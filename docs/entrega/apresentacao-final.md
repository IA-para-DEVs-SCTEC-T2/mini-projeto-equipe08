# Apresentação Final — FundamentAI

Roteiro para a apresentação técnica do mini-projeto.

## Grupo

| Campo | Valor |
|-------|-------|
| Nome do grupo | Equipe 08 |
| Integrantes | Alysson Girotto, Michele Oliveira, Fábio José Pegoraro, Maria de Lourdes Celeski, Gustavo Carmona |
| Projeto | FundamentAI — Analisador Fundamentalista de Ações e FIIs da B3 |

---

## Roteiro

### 1. Problema

O mercado de capitais brasileiro conta com mais de 900 ativos listados na B3 (ações e FIIs). Investidores — especialmente os iniciantes — enfrentam uma barreira estrutural para avaliar esses ativos:

- **Dispersão de informações:** dados relevantes estão espalhados em múltiplas plataformas (B3, CVM, corretoras, agregadores pagos).
- **Complexidade interpretativa:** indicadores como EV/EBITDA, ROE e P/VP exigem contexto técnico para serem compreendidos corretamente.
- **Custo de especialistas:** consultorias e plataformas premium estão fora do alcance de pequenos investidores.
- **Falta de padronização:** ações e FIIs têm métricas distintas, dificultando comparações e critérios unificados.
- **Tempo elevado:** uma análise mínima razoável de um único ativo pode levar horas de pesquisa manual.

**Público-alvo:** investidores iniciantes e intermediários da B3, e estudantes de finanças que buscam uma ferramenta educativa.

---

### 2. Solução

O **FundamentAI** é uma plataforma web que:

- Consolida dados financeiros públicos de ações e FIIs da B3 a partir de múltiplas fontes (fundamentus, yfinance, API do Banco Central).
- Aplica critérios objetivos de análise fundamentalista com indicadores específicos por tipo de ativo.
- Calcula um **score fundamentalista unificado (0–100)** com classificação qualitativa (Excelente / Bom / Regular / Fraco).
- Gera análises estruturadas via **LLM (Claude da Anthropic)** com veredito, pontos positivos/negativos, avaliação de risco e conclusão — em linguagem acessível.
- Apresenta os dados em um dashboard visual com gráficos, histórico de preços e comparação setorial.

> ⚠️ **Disclaimer obrigatório:** O FundamentAI não fornece recomendações de investimento. As análises são informativas e baseadas em dados históricos. A decisão final é sempre do usuário.

---

### 3. Arquitetura e Tecnologias

#### Stack

| Camada | Tecnologia | Papel |
|--------|-----------|-------|
| Backend | Python 3.8+ + FastAPI | API REST e lógica de negócio |
| Servidor ASGI | Uvicorn | Execução da API FastAPI |
| ORM | SQLAlchemy 2.0 | Abstração do banco (SQLite dev / PostgreSQL prod) |
| Coleta de dados | yfinance 0.2.x | Cotações, histórico DRE, dados de FIIs |
| Coleta de dados | fundamentus 0.3.x | Indicadores fundamentalistas de ações da B3 |
| Coleta de dados | API BCB/SGS | SELIC (série 11) e IPCA (série 433) |
| IA Generativa | Anthropic API (Claude) | Geração de análises textuais estruturadas |
| Agendamento | APScheduler 3.10 | ETL diário às 19h (fuso Brasília) |
| Frontend | React 19 + Vite | Interface do usuário (SPA) |
| Gráficos | Recharts | Visualizações e dashboards |
| HTTP Client | Axios | Chamadas do frontend à API |
| Testes backend | pytest | Testes unitários e de integração |
| Testes frontend | Vitest + Testing Library | Testes de componentes React |

#### Modelos de IA utilizados

| Modelo | Uso |
|--------|-----|
| `claude-sonnet-4-5` | Análises completas — maior qualidade de raciocínio |
| `claude-haiku-4-5` | Consultas rápidas ou de menor complexidade |

#### Como os componentes se comunicam

```
Fontes externas (fundamentus, yfinance, BCB)
        ↓
backend/collectors/     → coleta bruta por fonte e tipo de ativo
        ↓
backend/processors/     → classificação, cálculo de indicadores e scoring
        ↓
Banco de Dados          → persistência via SQLAlchemy (upsert)
        ↓
backend/prompts/        → prompt estruturado com dados + macro + score
        ↓
Anthropic API (Claude)  → análise em JSON estruturado
        ↓
backend/api/            → REST ao frontend (GET /api/ticker/{t} e POST /api/analysis/{t})
        ↓
frontend/ React         → dashboard, gráficos e veredito
```

#### Diagramas disponíveis

- **C4 Nível 1 — Contexto:** `docs/diagrams/c4/c4-nivel-1-contexto.md`
- **C4 Nível 2 — Container:** `docs/diagrams/c4/c4-nivel-2-container.md`
- **C4 Nível 3 — Componente:** `docs/diagrams/c4/c4-nivel-3-componente.md`
- **C4 Nível 4 — Código (classes):** `docs/diagrams/c4/c4-nivel-4-codigo.md`
- **C4 Nível 4 — Código (estrutura):** `docs/diagrams/c4/c4-nivel-4-codigo-estrutura.md`
- **UML Sequência — Consulta e Análise:** `docs/uml-sequencia-consulta-analise.md`

---

### 4. Funcionalidades Implementadas

| Funcionalidade | Status |
|----------------|--------|
| Consulta de ativo por ticker (ações e FIIs da B3) | Completa |
| Classificação automática do tipo de ativo (stock / fii) | Completa |
| Score fundamentalista unificado (0–100) com pesos por tipo de ativo | Completa |
| Classificação qualitativa do score (Excelente / Bom / Regular / Fraco) | Completa |
| Geração de análise via LLM (Claude) com veredito, pontos positivos/negativos, risco e conclusão | Completa |
| Injeção de contexto macroeconômico (SELIC e IPCA) nos prompts | Completa |
| Dashboard visual com gráficos e histórico de preços | Completa |
| Comparação setorial dos indicadores | Completa |
| Identificação e bloqueio de tickers inativos (HTTP 404 com mensagem explicativa) | Completa |
| ETL diário automatizado pós-fechamento do mercado (19h Brasília, APScheduler) | Completa |
| Garantia de qualidade de dados (ensure_min_indicators — mínimo 3 indicadores por ticker) | Completa |
| Script de população inicial do banco (~993 tickers da B3) | Completa |
| Script de população de FIIs (lista curada de 180 FIIs confirmados) | Completa |
| Relatórios operacionais (inativos, nulos, anomalias de indicadores) | Completa |
| Cache de análises LLM com TTL de 24h | Completa |
| Página 404 e tratamento de recursos não implementados no frontend | Completa |
| Título dinâmico da página e favicon por aba ativa | Completa |
| Tratamento de ausência de chave Anthropic com mensagem explicativa | Completa |
| Testes unitários — processors (scoring, indicators, comparator, classifier, validator) | Completa |
| Testes de API — endpoints (ticker e analysis) | Completa |
| Testes de collectors (bacen, fundamentus, yfinance) | Completa |
| Coleção Postman com 21 requests e testes automatizados | Completa |

---

### 5. Uso de IA

#### Como a IA foi utilizada no desenvolvimento

O projeto utilizou o **Kiro** (IDE com IA integrada, modo Auto) como ferramenta principal de desenvolvimento assistido. O Kiro foi empregado em praticamente todas as etapas do projeto:

| Tarefa | Como a IA foi usada |
|--------|---------------------|
| Scaffolding inicial do projeto | Geração da estrutura de diretórios, arquivos base e configurações |
| Implementação dos collectors | Geração dos módulos de coleta (fundamentus, yfinance, BCB) com tratamento de erros |
| Lógica de scoring | Implementação das funções de score por tipo de ativo com pesos e thresholds |
| Classificação de ativos | Implementação do `asset_classifier.py` com dois níveis (offline + yfinance) |
| Prompts para a LLM | Criação e versionamento do template de prompt em `backend/prompts/builder.py` |
| Testes unitários | Geração da suíte de testes (187 testes) para processors, collectors e endpoints |
| Documentação | Geração do PRD, User Stories, diagramas C4 e UML de sequência |
| Frontend | Implementação dos componentes React (ScoreCard, IndicatorTable, Chart, Verdict) |
| Integração frontend-backend | Conexão da interface com a API REST, remoção de dados mock |
| Steering files | Definição do contexto permanente do projeto em `.kiro/steering/` |

#### O que foi aceito, ajustado ou descartado

- **Aceito diretamente:** estrutura de diretórios, modelos SQLAlchemy, lógica de scoring, testes unitários, diagramas C4.
- **Ajustado:** prompts da LLM (refinados para melhorar a qualidade das análises), classificação de FIIs (adicionada lista `_NOT_FII_UNITS` com ~120 units conhecidas após identificar falsos positivos), normalização do `dividendYield` do yfinance (regra: se `dy_raw > 1.0` → divide por 100).
- **Descartado:** abordagem inicial de classificação de FIIs apenas por sufixo `11` (insuficiente — units de empresas como SANB11 e TAEE11 também terminam em 11).

#### Como a IA é usada no produto final

O produto utiliza a **Anthropic API (Claude)** para gerar análises fundamentalistas estruturadas. O fluxo é:

1. Dados financeiros processados (indicadores por tipo de ativo, macro) são injetados em um prompt estruturado versionado (`backend/prompts/builder.py`, versão 1.0.0).
2. O prompt é enviado ao Claude (Sonnet para análises completas, Haiku para consultas rápidas).
3. A resposta é retornada em JSON estruturado com: veredito, score, pontos positivos/negativos, explicação dos indicadores, avaliação de risco e conclusão.
4. O resultado é persistido no banco com TTL de 24h para cache.

---

### 6. Testes e Evidências

#### Testes automatizados — Backend

| Tipo | Arquivo(s) | Resultado |
|------|-----------|-----------|
| Unitário — Scoring | `backend/tests/processors/test_scoring.py` | Passando |
| Unitário — Indicators | `backend/tests/processors/test_indicators.py` | Passando |
| Unitário — Comparator | `backend/tests/processors/test_comparator.py` | Passando |
| Unitário — Asset Classifier | `backend/tests/processors/test_asset_classifier.py` | Passando |
| Unitário — Data Validator | `backend/tests/processors/test_data_validator.py` | Passando |
| Collector — BCB | `backend/tests/collectors/test_bacen.py` | Passando |
| Collector — fundamentus | `backend/tests/collectors/test_fundamentus.py` | Passando |
| Collector — yfinance | `backend/tests/collectors/test_yfinance.py` | Passando |
| API — Endpoints | `backend/tests/api/test_endpoints.py` | Passando |

**Total: 187 testes passando** (executado com `python -m pytest backend/tests/ -q`)

#### Testes automatizados — Frontend

Testes de componentes React com Vitest + Testing Library.

```bash
# Executar testes do frontend
cd frontend && npm test
```

#### Coleção Postman

Disponível em `docs/FundamentAI.postman_collection.json` — 21 requests com testes automatizados cobrindo os endpoints `GET /api/ticker/{ticker}` e `POST /api/analysis/{ticker}`.

#### Cobertura de indicadores (referência: 2026-05-17)

| Tipo | Indicador | Cobertura no banco |
|------|-----------|-------------------|
| Ação | ROE | 82,8% |
| Ação | Margem Líquida | 54,5% |
| Ação | P/L | 30,2% |
| FII | Dividend Yield | 80,0% |
| FII | CAGR Dividendos | 90,0% |

> Indicadores ausentes recebem score neutro (50 pts) — decisão de design documentada em `docs/compliance.md`.

---

### 7. Decisões Técnicas

| Decisão | Justificativa |
|---------|--------------|
| **Output unificado para ações e FIIs** | O formato de resposta da API é idêntico para ambos os tipos, garantindo que o frontend não precise diferenciar o tipo de ativo na camada de renderização. |
| **fundamentus para ações, yfinance exclusivo para FIIs** | O `fundamentus` não suporta FIIs via `get_papel()`. A separação de fontes por tipo de ativo garante cobertura completa. |
| **Dois níveis de classificação de ativos** | Nível 1 offline (regex + lista `_NOT_FII_UNITS`) para performance; Nível 2 online via yfinance (`industryKey`) para confirmação definitiva. Necessário porque units de empresas (SANB11, TAEE11) também terminam em `11`. |
| **Score neutro (50 pts) para indicadores ausentes** | Descartar tickers com dados incompletos eliminaria a maioria dos ativos da B3 (cobertura de P/L é ~30%, EV/EBITDA ~5%). O score neutro representa "sem informação suficiente para penalizar ou premiar". |
| **Prompts versionados em `backend/prompts/`** | Nunca hardcoded nas rotas — facilita manutenção, auditoria e evolução dos templates sem alterar a lógica da API. |
| **Cache de análises LLM com TTL de 24h** | Reduz custo e latência — análises geradas pelo Claude são reutilizadas durante o dia, com nova geração após o ETL diário. |
| **SQLite em dev, PostgreSQL em prod via SQLAlchemy** | Zero configuração em desenvolvimento; robustez e concorrência em produção. A abstração ORM garante portabilidade sem SQL vendor-specific. |
| **ETL independente da API (APScheduler)** | O pipeline diário roda como processo separado, permitindo reiniciar ou escalar a API sem afetar a coleta de dados. |
| **Mínimo de 3 indicadores por ticker** | Tickers com menos de 3 indicadores após tentativas de enriquecimento são movidos para `inactive_tickers` — garante qualidade mínima do score calculado. |
| **Normalização do DY do yfinance para FIIs** | O yfinance retorna `dividendYield` em escala inconsistente (decimal ou percentual). Regra aplicada: se `dy_raw > 1.0` → divide por 100. |

---

### 8. Aprendizados

- **Desenvolvimento assistido por IA acelera, mas exige revisão crítica:** a IA gerou código funcional rapidamente, mas decisões como a classificação de FIIs e a normalização do DY exigiram ajustes manuais baseados em conhecimento de domínio que a IA não tinha.
- **Qualidade de dados é o maior desafio em projetos de dados financeiros:** cobertura inconsistente entre fontes (fundamentus vs. yfinance), escalas diferentes para o mesmo indicador e tickers inativos exigiram camadas de validação e enriquecimento que não estavam no escopo inicial.
- **Separação de responsabilidades facilita testes e manutenção:** a decisão de isolar lógica de negócio em `processors/` (sem dependência de banco ou API externa) permitiu criar 187 testes unitários sem necessidade de mocks complexos.
- **Prompts estruturados e versionados são essenciais para LLMs em produção:** a qualidade das análises geradas pelo Claude melhorou significativamente após estruturar o prompt com seções bem definidas (indicadores, macro, score, comparação setorial) e definir explicitamente o formato de saída JSON.
- **O Kiro como IDE com IA integrada mudou o fluxo de desenvolvimento:** o uso de steering files para injetar contexto permanente do projeto em todas as interações reduziu drasticamente o tempo gasto em explicações repetitivas ao agente.

---

## Tempo sugerido

Conforme orientação do professor em aula.

---

## Referências

- Repositório: https://github.com/IA-para-DEVs-SCTEC-T2/FundamentAI
- PRD completo: `docs/PRD.md`
- User Stories: `docs/user_stories.md`
- Diagramas C4: `docs/diagrams/c4/`
- Diagrama UML de Sequência: `docs/uml-sequencia-consulta-analise.md`
- Compliance e governança de dados: `docs/compliance.md`
- Coleção Postman: `docs/FundamentAI.postman_collection.json`
