# Evidências

Registro das evidências de execução do projeto FundamentAI.

## Grupo

| Campo | Valor |
|-------|-------|
| Nome do grupo | Equipe 08 |
| Integrantes | Alysson Girotto, Michele Oliveira, Fábio José Pegoraro, Maria de Lourdes Celeski, Gustavo Carmona |
| Projeto | FundamentAI — Analisador Fundamentalista de Ações e FIIs da B3 |

---

## Testes Automatizados

### Backend — 187 testes passando

Executar com: `python -m pytest backend/tests/ -q` (da raiz do projeto, com venv ativo)

| Tipo | Arquivo | Testes | Resultado |
|------|---------|--------|-----------|
| API — Endpoints | `backend/tests/api/test_endpoints.py` | 14 | Passando |
| Collector — BCB | `backend/tests/collectors/test_bacen.py` | 7 | Passando |
| Collector — fundamentus | `backend/tests/collectors/test_fundamentus.py` | 5 | Passando |
| Collector — yfinance | `backend/tests/collectors/test_yfinance.py` | 4 | Passando |
| Processor — Asset Classifier | `backend/tests/processors/test_asset_classifier.py` | 28 | Passando |
| Processor — Comparator | `backend/tests/processors/test_comparator.py` | 4 | Passando |
| Processor — Data Validator | `backend/tests/processors/test_data_validator.py` | 36 | Passando |
| Processor — Indicators | `backend/tests/processors/test_indicators.py` | 9 | Passando |
| Processor — Scoring | `backend/tests/processors/test_scoring.py` | 80 | Passando |
| **Total** | | **187** | **187/187 passando** |

**Saída do terminal:**
```
187 passed, 12 warnings in 4.72s
```

**Evidências em imagem:**

| Arquivo | Descrição |
|---------|-----------|
| `docs/screenshots/testes_backend_1.png` | Execução dos testes — parte 1 |
| `docs/screenshots/testes_backend_2.png` | Execução dos testes — parte 2 (resultado final) |

---

### Frontend — 7 testes passando

Executar com: `npm test -- --run` (no diretório `frontend/`)

| Tipo | Arquivo | Teste | Resultado |
|------|---------|-------|-----------|
| Service | `src/services/api.test.js` | deve chamar getTickerData e retornar os dados corretamente | Passando |
| Service | `src/services/api.test.js` | deve lidar com erro no getTickerData | Passando |
| Service | `src/services/api.test.js` | deve chamar getAnalysis e retornar os dados corretamente | Passando |
| Componente | `src/pages/Analysis.test.jsx` | deve exibir estado de carregamento inicialmente | Passando |
| Componente | `src/pages/Analysis.test.jsx` | deve renderizar os dados do ativo após o carregamento | Passando |
| Componente | `src/pages/Analysis.test.jsx` | deve realizar uma nova busca ao submeter o formulário | Passando |
| Componente | `src/pages/Analysis.test.jsx` | deve exibir mensagem de erro se a requisição de dados falhar | Passando |

**Saída do terminal:**
```
Test Files  2 passed (2)
     Tests  7 passed (7)
```

**Evidência em imagem:**

| Arquivo | Descrição |
|---------|-----------|
| `docs/screenshots/testes_frontend.png` | Execução dos testes do frontend — resultado final |

---

### Coleção Postman

21 requests com testes automatizados cobrindo os endpoints `GET /api/ticker/{ticker}` e `POST /api/analysis/{ticker}`.

Arquivo: `docs/FundamentAI.postman_collection.json`

---

## Interface

### Vídeo de demonstração

| Arquivo | Descrição |
|---------|-----------|
| `docs/demo/FundamentAI_Demo.mp4` | Demonstração completa da aplicação em funcionamento |

### Screenshots

Screenshots disponíveis em `docs/screenshots/`:

| Funcionalidade | Arquivo de evidência |
|----------------|---------------------|
| Página inicial (busca por ticker) | `docs/screenshots/pagina_inicial.png` |
| Página do ativo — visão geral | `docs/screenshots/pagina_ativo_1.png` |
| Página do ativo — indicadores e gráficos | `docs/screenshots/pagina_ativo_2.png` |
| Estado de carregamento | `docs/screenshots/pagina_ativo_carregando.png` |
| Modal de detalhes do score | `docs/screenshots/detalhes_score.png` |
| Página de aprendizado | `docs/screenshots/pagina_aprendizado.png` |
| Página em construção (Coming Soon) | `docs/screenshots/pagina_construcao.png` |

---

## GitHub

| Artefato | Link |
|----------|------|
| Repositório | https://github.com/IA-para-DEVs-SCTEC-T2/mini-projeto-fundamentAI |
| Issues | https://github.com/IA-para-DEVs-SCTEC-T2/mini-projeto-fundamentAI/issues |
| Pull Requests | https://github.com/IA-para-DEVs-SCTEC-T2/mini-projeto-fundamentAI/pulls |
| Branches | https://github.com/IA-para-DEVs-SCTEC-T2/mini-projeto-fundamentAI/branches |
| Project Board | https://github.com/orgs/IA-para-DEVs-SCTEC-T2/projects/8 |

### Resumo do histórico Git

| Métrica | Valor |
|---------|-------|
| Total de commits | 140 |
| Pull Requests mergeados | 34 (PR #2 ao PR #79) |
| Branches criadas | ~30 branches de trabalho (feature, fix, docs, chore, test, release) |
| Contribuidores | 5 (Alysson Girotto, Michele Oliveira, Fábio José Pegoraro, Maria de Lourdes Celeski, Gustavo Carmona) |

### Principais Pull Requests mergeados

| PR | Branch | Descrição |
|----|--------|-----------|
| #79 | `feat/implementar-tratamento-de-retorno-sem-chave-anthropic-configurada` | Tratamento de ausência de chave Anthropic |
| #78 | `feat/implementar-página-404-not-found-e-tratamento-para-recursos-não-implementados` | Página 404 e Coming Soon |
| #76 | `feat/customizar-título-da-página-e-favicon-dinamicamente` | Título dinâmico e favicon |
| #74 | `feature/integracao-frontend-backend` | Integração completa frontend ↔ backend |
| #71 | `feature/populacao-banco-qualidade-dados-e-testes` | Scripts de população, qualidade de dados e testes |
| #70 | `feature/frontend-telas-dashboard` | Telas e componentes do dashboard |
| #67 | `docs/adicionar-prd` | PRD, diagramas C4 e documentação |
| #61 | `feature/backend-refactoring-acoes-fiis-compliance` | Refatoração backend — suporte a FIIs e compliance |
| #58 | `test/backend-collectors-api-issue34-35` | Testes de collectors e API |
| #57 | `test/backend-processors-issue33` | Testes de processors |
| #56 | `feature/frontend-dashboard` | Primeira versão do dashboard React |
| #51 | `feature/endpoint-analise` | Endpoint POST /api/analysis/{ticker} |
| #49 | `feature/builder-prompts` | Builder de prompts estruturados para LLM |
| #45 | `feature/coletor-bacen` | Coletor BCB (SELIC e IPCA) |
| #44 | `feature/coletor-fundamentus` | Coletor fundamentus |
| #43 | `feature/coletor-yfinance` | Coletor yfinance |

---

## Observações

- O backend possui 187 testes passando com cobertura de todos os módulos críticos: scoring, indicators, asset_classifier, data_validator, comparator, collectors e endpoints da API.
- O frontend possui 7 testes passando, cobrindo os serviços de API e os principais fluxos do componente `Analysis`.
- Screenshots da interface estão disponíveis em `docs/screenshots/` e cobrem os principais fluxos da aplicação.

---

## Deploy

A versão atual da aplicação não foi publicada para acesso externo. É necessário clonar o repositório e executar localmente.

## Link da apresentação

A apresentação inicial sobre a ideia do projeto pode ser consultada em https://ia-para-devs-sctec-t2.github.io/mini-projeto-fundamentAI/

O vídeo de demonstração está disponível em `docs/demo/FundamentAI_Demo.mp4`
