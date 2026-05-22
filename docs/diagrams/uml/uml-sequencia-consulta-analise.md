# UML — Diagrama de Sequência: Consulta e Análise de Ativo

> **Tipo:** Diagrama de Sequência (UML)  
> **Escopo:** Fluxo completo de uma consulta de ticker seguida de geração de análise via LLM  
> **Endpoints cobertos:** `GET /api/ticker/{ticker}` e `POST /api/analysis/{ticker}`  
> **Baseado em:** código-fonte de `backend/api/routes/ticker.py` e `backend/api/routes/analysis.py`

---

## Fluxo 1 — GET /api/ticker/{ticker}

Cobre os três caminhos possíveis: ticker inativo (HTTP 404), FII e ação.

```mermaid
sequenceDiagram
    autonumber

    actor Usuario as Usuário
    participant Frontend as Frontend React
    participant API as API REST<br/>(FastAPI)
    participant Classifier as AssetClassifier<br/>(processors/)
    participant DB as Banco de Dados<br/>(SQLite / PostgreSQL)
    participant Fundamentus as Collector: fundamentus
    participant YFinance as Collector: yfinance
    participant FIICollector as Collector: fii
    participant Indicators as IndicatorsCalculator<br/>(processors/)
    participant Scoring as ScoringEngine<br/>(processors/)

    Usuario->>Frontend: digita ticker (ex: PETR4 ou HGLG11)
    Frontend->>API: GET /api/ticker/{ticker}

    %% Validação de formato
    API->>API: valida formato do ticker<br/>(regex ^[A-Z]{4}\d{1,2}(F)?$)

    alt formato inválido
        API-->>Frontend: HTTP 400 — formato inválido
        Frontend-->>Usuario: exibe mensagem de erro
    end

    %% Verificação de inativo
    API->>DB: get_inactive_symbols()
    DB-->>API: set de símbolos inativos

    alt ticker está inativo
        API-->>Frontend: HTTP 404 — ticker inativo<br/>(reason: "inactive")
        Frontend-->>Usuario: exibe mensagem explicativa<br/>"ativo sem cotação ou dados disponíveis"
    end

    %% Classificação do tipo de ativo
    API->>Classifier: classify_asset_type(ticker)
    Note over Classifier: Nível 1 (offline):<br/>regex ^[A-Z]{4}11$ + lista _NOT_FII_UNITS
    Classifier-->>API: "stock" ou "fii"

    %% ─────────────────────────────────────────────
    %% CAMINHO A: AÇÃO
    %% ─────────────────────────────────────────────
    alt asset_type == "stock"

        API->>YFinance: get_stock_quote(ticker)
        YFinance-->>API: cotação atual (preço, variação, volume, market_cap)

        API->>YFinance: get_financial_statements(ticker)<br/>+ extract_key_financials()
        YFinance-->>API: demonstrativos financeiros<br/>(receita, lucro, patrimônio, dívida)

        API->>Fundamentus: get_fundamentals(ticker)<br/>+ get_sector(ticker)
        Fundamentus-->>API: indicadores fundamentalistas<br/>(P/L, ROE, Margem, EV/EBITDA, DY)<br/>+ setor da empresa

        API->>YFinance: get_price_history(ticker, years=N)
        YFinance-->>API: histórico de preços (DataFrame)

        API->>Indicators: calculate_all_indicators(financial_data, quote, fundamentus_data)
        Indicators-->>API: indicadores calculados<br/>(roe, net_margin, debt_ebitda, ev_ebitda, pe_ratio, pb_ratio, dy, growth)

        API->>Scoring: calculate_score(indicators, asset_type="stock")
        Note over Scoring: Pesos: ROE 20%, P/L 15%,<br/>Dívida/EBITDA 15%, Margem 15%,<br/>EV/EBITDA 10%, DY 10%, CAGR 15%
        Scoring-->>API: score (0–100), label, breakdown, available_indicators

        API->>DB: upsert Ticker + FinancialData + Indicators
        DB-->>API: confirmação

        API-->>Frontend: HTTP 200 — TickerResponse<br/>{ticker, name, sector, asset_type: "stock",<br/>quote, indicators, score, price_history,<br/>data_source: "fundamentus + yfinance"}

    %% ─────────────────────────────────────────────
    %% CAMINHO B: FII
    %% ─────────────────────────────────────────────
    else asset_type == "fii"

        API->>FIICollector: get_fii_data(ticker)
        Note over FIICollector: Fonte exclusiva: yfinance<br/>Normaliza DY: se dy_raw > 1.0 → divide por 100
        FIICollector-->>API: dados do FII<br/>(preço, P/VP, P/L, DY, crescimento DY,<br/>histórico de dividendos)

        API->>YFinance: get_price_history(ticker, years=N)
        YFinance-->>API: histórico de preços (DataFrame)

        API->>Indicators: calculate_fii_indicators(fii_data)
        Indicators-->>API: indicadores calculados<br/>(pb_ratio, pe_ratio, dividend_yield, dividend_growth_yoy)

        API->>Scoring: calculate_score(indicators, asset_type="fii")
        Note over Scoring: Pesos: DY 35%, P/VP 30%,<br/>Crescimento DY 20%, P/L 15%
        Scoring-->>API: score (0–100), label, breakdown, available_indicators

        API->>DB: upsert Ticker + FinancialData + Indicators
        DB-->>API: confirmação

        API-->>Frontend: HTTP 200 — TickerResponse<br/>{ticker, sector: "Fundos Imobiliários",<br/>asset_type: "fii", quote, indicators,<br/>score, price_history,<br/>data_source: "yfinance"}

    end

    Frontend-->>Usuario: exibe ScoreCard + IndicatorTable<br/>+ Chart (histórico de preços)
```

---

## Fluxo 2 — POST /api/analysis/{ticker}

Cobre o caminho feliz (análise gerada com sucesso), o retorno de cache e os casos de falha da LLM.

```mermaid
sequenceDiagram
    autonumber

    actor Usuario as Usuário
    participant Frontend as Frontend React
    participant API as API REST<br/>(FastAPI)
    participant DB as Banco de Dados<br/>(SQLite / PostgreSQL)
    participant YFinance as Collector: yfinance
    participant Fundamentus as Collector: fundamentus
    participant BCB as Collector: bacen<br/>(API BCB/SGS)
    participant Indicators as IndicatorsCalculator<br/>(processors/)
    participant Scoring as ScoringEngine<br/>(processors/)
    participant Comparator as SectorComparator<br/>(processors/)
    participant Builder as PromptBuilder<br/>(prompts/builder.py)
    participant Anthropic as Anthropic API<br/>(Claude Sonnet / Haiku)

    Usuario->>Frontend: solicita análise do ativo
    Frontend->>API: POST /api/analysis/{ticker}<br/>{model: "sonnet"|"haiku", use_cache: true}

    %% ─────────────────────────────────────────────
    %% VERIFICAÇÃO DE CACHE
    %% ─────────────────────────────────────────────
    API->>DB: get_latest_analysis(ticker_id)<br/>verifica TTL de 24h
    DB-->>API: análise recente ou null

    alt análise em cache válido (< 24h)
        API-->>Frontend: HTTP 200 — AnalysisResponse<br/>{cached: true, verdict, score,<br/>positive_points, negative_points,<br/>conclusion, disclaimer}
        Frontend-->>Usuario: exibe análise (do cache)
    end

    %% ─────────────────────────────────────────────
    %% COLETA DE DADOS (cache inválido ou ausente)
    %% ─────────────────────────────────────────────
    API->>YFinance: get_stock_quote(ticker)
    YFinance-->>API: cotação atual

    API->>YFinance: get_financial_statements(ticker)<br/>+ extract_key_financials()
    YFinance-->>API: demonstrativos financeiros

    API->>Fundamentus: get_fundamentals(ticker)<br/>+ get_sector(ticker)

    alt fundamentus indisponível
        Note over Fundamentus,API: falha silenciosa — continua com<br/>financial_data parcial (só cotação)
    end

    Fundamentus-->>API: indicadores fundamentalistas + setor

    API->>BCB: get_macro_context()
    Note over BCB: SELIC (série SGS 11)<br/>IPCA (série SGS 433)

    alt BCB indisponível
        Note over BCB,API: fallback: macro = {} (dict vazio)<br/>prompt continua sem contexto macro
    end

    BCB-->>API: {selic_rate, ipca_12m}

    %% ─────────────────────────────────────────────
    %% PROCESSAMENTO
    %% ─────────────────────────────────────────────
    API->>Indicators: calculate_all_indicators(financial_data, quote, fundamentus_data)
    Indicators-->>API: indicadores calculados

    API->>Scoring: calculate_score(indicators, asset_type)
    Scoring-->>API: score (0–100), label, breakdown

    %% Comparação setorial (best-effort)
    API->>Comparator: get_sector_companies(sector)<br/>calculate_sector_averages()<br/>compare_to_sector()

    alt setor sem dados comparativos
        Note over Comparator,API: sector_comparison = None<br/>análise continua sem comparação setorial
    end

    Comparator-->>API: sector_comparison (posicionamento vs. média)

    %% ─────────────────────────────────────────────
    %% CONSTRUÇÃO DO PROMPT
    %% ─────────────────────────────────────────────
    API->>Builder: build_analysis_prompt(ticker, financial_data,<br/>indicators, macro, score_result,<br/>sector_comparison, sector)
    Note over Builder: Injeta dados no template v1.0.0<br/>Formata indicadores, score breakdown,<br/>contexto macro e comparação setorial
    Builder-->>API: {system_prompt, user_prompt, prompt_version: "1.0.0"}

    %% ─────────────────────────────────────────────
    %% CHAMADA À ANTHROPIC API
    %% ─────────────────────────────────────────────
    API->>Anthropic: messages.create(model, system_prompt,<br/>user_prompt, max_tokens=2048,<br/>timeout=60s)

    alt timeout (> 60s)
        Anthropic-->>API: APITimeoutError
        API-->>Frontend: HTTP 503 — "Timeout na API de análise"
        Frontend-->>Usuario: exibe score local + mensagem<br/>"análise textual indisponível no momento"
    end

    alt erro de conexão / rate limit
        Anthropic-->>API: APIConnectionError | RateLimitError
        API-->>Frontend: HTTP 503 — serviço temporariamente indisponível
        Frontend-->>Usuario: exibe mensagem de erro sem stack trace
    end

    alt ANTHROPIC_API_KEY ausente ou inválida
        API-->>Frontend: HTTP 503 — chave não configurada
        Frontend-->>Usuario: exibe mensagem de configuração
    end

    Anthropic-->>API: resposta JSON estruturada<br/>(verdict, score, confidence_level,<br/>positive_points, negative_points,<br/>indicators_explanation, conclusion,<br/>risk_assessment, disclaimer)

    %% ─────────────────────────────────────────────
    %% PARSING E PERSISTÊNCIA
    %% ─────────────────────────────────────────────
    API->>API: parse_llm_response(raw_response)<br/>remove markdown, valida JSON,<br/>verifica campos obrigatórios

    alt resposta inválida (JSON malformado)
        API-->>Frontend: HTTP 500 — "Resposta da LLM em formato inválido"
    end

    API->>DB: AnalysisRepository.create()<br/>(verdict, score, positive_points,<br/>negative_points, indicators_explanation,<br/>conclusion, model_used, prompt_version,<br/>raw_response)
    DB-->>API: confirmação

    API-->>Frontend: HTTP 200 — AnalysisResponse<br/>{ticker, verdict, score, confidence_level,<br/>positive_points, negative_points,<br/>indicators_explanation, moment_suggestion,<br/>conclusion, risk_assessment,<br/>disclaimer, model_used,<br/>prompt_version, cached: false}

    Frontend-->>Usuario: exibe Verdict + ScoreCard<br/>+ explicações dos indicadores<br/>+ disclaimer obrigatório
```

---

## Notas Técnicas

| Aspecto | Detalhe |
|---|---|
| **Cache de análise** | TTL de 24h — verificado via `AnalysisRepository.get_latest()` antes de qualquer coleta |
| **Classificação de ativo** | Nível 1 offline: regex `^[A-Z]{4}11$` + lista `_NOT_FII_UNITS` (~120 units conhecidas) |
| **Fonte de dados — ações** | `fundamentus` (indicadores principais) + `yfinance` (cotação, DRE histórico) |
| **Fonte de dados — FIIs** | `yfinance` exclusivamente — `fundamentus` não suporta FIIs via `get_papel()` |
| **Normalização de DY (FIIs)** | Se `dy_raw > 1.0` → divide por 100 (inconsistência do yfinance) |
| **Score neutro** | Indicadores ausentes (`None`) recebem 50 pts — nunca bloqueiam o cálculo |
| **Fallback de fontes** | `fundamentus` e `BCB` indisponíveis → pipeline continua com dados parciais |
| **Timeout da LLM** | 60 segundos — excedido retorna HTTP 503; frontend exibe score local sem análise textual |
| **Persistência** | Upsert em `Ticker`, `FinancialData` e `Indicators` a cada consulta; `Analysis` criada a cada geração |
| **Disclaimer** | Incluído em toda `AnalysisResponse` — obrigatório conforme compliance do produto |

---

*Referências: [PRD.md](../PRD.md) · [C4 Nível 3 — Componente](./c4/c4-nivel-3-componente.md) · [user_stories.md](../user_stories.md)*
