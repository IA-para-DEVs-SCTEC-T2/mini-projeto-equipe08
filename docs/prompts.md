# Prompts — FundamentAI

Este documento reúne os prompts utilizados ao longo do desenvolvimento do projeto FundamentAI, incluindo o registro do mecanismo de rastreabilidade adotado pela equipe e o histórico completo de interações com o agente Kiro.

---

## Log Automático de Prompts via Hook do Kiro

Durante o desenvolvimento do projeto, a equipe implementou um **hook no Kiro** para registro automático de todos os prompts submetidos ao agente. O objetivo foi garantir rastreabilidade completa das interações com a IA ao longo do ciclo de desenvolvimento, sem exigir nenhuma ação manual dos membros.

### Como funciona

O hook intercepta o evento `promptSubmit` do Kiro e executa um script Python que:

1. Detecta a branch Git ativa no momento do prompt
2. Identifica o usuário via `git config user.name`
3. Gera um timestamp no horário de Brasília (UTC−3)
4. Captura o conteúdo do prompt (quando disponível via API do Kiro)
5. Salva a entrada em `.kiro/prompt-logs/<nome-da-branch>.md`

Prompts triviais (confirmações curtas como "sim", "ok", "run") e prompts sem conteúdo capturável são filtrados automaticamente para manter os logs limpos.

> Documentação técnica completa do sistema de logging (instalação, formato de entrada, troubleshooting, limitações e evolução futura): [`docs/prompt-logging.md`](./prompt-logging.md)

---

## Histórico de Prompts por Branch

Os logs a seguir foram coletados automaticamente pelo hook. Estão organizados cronologicamente por branch de trabalho.

---

### `chore/definicao-gitflow` — 2026-04-30 · Alysson Girotto

> Branch de configuração inicial do GitFlow e testes do hook de logging. A maioria dos prompts desta branch são registros de validação do próprio sistema de captura.

| # | Data/hora | Prompt |
|---|---|---|
| 1 | 2026-04-30 15:31:00 | `Test prompt content` |
| 2 | 2026-04-30 15:31:57 | `Testing environment variable capture` |
| 3 | 2026-04-30 15:37:54 | `Test execution: Implement authentication feature` |
| 4 | 2026-04-30 15:38:09 | `Test with environment variable: Add user authentication` |
| 5 | 2026-04-30 15:38:46 | `Test with special characters: ação, configuração, análise técnica` |

---

### `feat/log-prompts` — 2026-05-03 · Alysson Girotto

> Branch de implementação e correção do sistema de logging de prompts.

| # | Data/hora | Prompt |
|---|---|---|
| 1 | 2026-05-03 10:25:27 | `Teste de prompt significativo para verificar se o logging está funcionando` |
| 2 | 2026-05-03 10:28:33 | `Esse é um prompt para testar o funcionamento após correções` |
| 3 | 2026-05-03 10:34:10 | `Teste manual de execução do script` |
| 4 | 2026-05-03 10:34:20 | `Teste de captura via stdin` |
| 5 | 2026-05-03 10:43:47 | `Esse é um novo teste enviando um prompt via UI para verificar se agora funciona corretamente` |
| 6 | 2026-05-03 10:44:16 | `Ótimo. Quero fazer o commit com a correção` |

---

### `docs/adicionar-prd` — 2026-05-14 · Alysson Girotto

> Branch de criação da documentação do produto: PRD, BDD, diagramas C4 e pull request.

#### Prompt 1 — Geração do PRD
**2026-05-14 16:48:55**

```
Atue como um **Especialista em Gestão de Produtos** com vasta experiência em metodologias ágeis
e documentação estratégica. Sua missão é consolidar a visão do projeto e gerar o arquivo final
**`docs/PRD.md`**.

### Referências e Contexto
Você deve utilizar como base os arquivos já existentes localizados no diretório de diretrizes do
projeto. Analise-os profundamente para garantir que o PRD seja uma evolução técnica e estratégica fiel:
1. **`.kiro/steering/product.md`**: Contém a especificação inicial e o descritivo do projeto.
2. **`.kiro/steering/structure.md`**: Utilize para detalhar o fluxo de funcionamento e a organização lógica.
3. **`.kiro/steering/tech.md`**: Utilize para preencher as seções de Stack Tecnológica e Arquitetura.
4. **`readme.md`**: Utilize para contexto adicional de identidade e visão geral.

### Diretriz Metodológica
Siga rigorosamente os princípios de gerenciamento de produtos da Atlassian. O documento deve focar
na criação de um entendimento compartilhado, priorizando o valor entregue ao usuário.

### Estrutura Obrigatória do `docs/PRD.md`
1. Visão Geral e Público-Alvo
2. Requisitos Funcionais e Não-funcionais
3. Regras de Negócio
4. Arquitetura
5. User Stories (Mínimo de 5) com critérios de aceite
6. Fluxo de Funcionamento
7. Stack Tecnológica
8. Próximos Passos (Roadmap)

Realize a análise dos arquivos mencionados e gere o conteúdo completo para o `docs/PRD.md`.
```

---

#### Prompt 2 — Correção no PRD sobre classificação de tickers
**2026-05-14 17:22:03**

```
Corrija o arquivo PRD. Nem todo arquivo que termina em 11 é FII.
SAPR11 por exemplo é uma UNIT, classificada no grupo de ações.
```

---

#### Prompt 3 — Refinamento das User Stories com BDD (Gherkin)
**2026-05-14 17:26:46**

```
Agora atue como um **Product Owner Especialista em BDD.** Sua tarefa é pegar as User Stories
geradas para o `docs/PRD.md` e refiná-las utilizando a sintaxe **Gherkin (Dado que... Quando... Então...)**.

### O Objetivo
Transformar os critérios de aceite genéricos em cenários de teste claros, cobrindo tanto o
"caminho feliz" quanto os cenários de exceção.

### Instruções de Refinamento
Para cada User Story, crie pelo menos dois cenários:
1. **Cenário de Sucesso (Happy Path)**
2. **Cenário de Falha/Exceção (Edge Case)**

Atualize a seção de User Stories no `docs/PRD.md` com este nível de detalhamento.
```

---

#### Prompt 4 — Diagramas C4 (Nível 1 — Contexto)
**2026-05-14 17:43:48**

```
Agora atue como um **Arquiteto de Software especialista em C4 Model**. Sua tarefa é gerar os
**4 níveis do Diagrama C4** do projeto FundamentAI em Mermaid, de forma incremental.

### Fontes de Contexto Obrigatórias
- `docs/PRD.md`, `.kiro/steering/tech.md`, `.kiro/steering/structure.md`
- Estrutura real do repositório

### Convenção para Elementos Pendentes
Adicione `*` ao rótulo de todo elemento pendente de implementação.

### Regra de Nomenclatura
| Nível | Arquivo |
|---|---|
| 1 — Contexto | `c4-nivel-1-contexto.md` |
| 2 — Container | `c4-nivel-2-container.md` |
| 3 — Componente | `c4-nivel-3-componente.md` |
| 4 — Código | `c4-nivel-4-codigo.md` |

**Comece pelo Nível 1 (Contexto). Aguarde confirmação para avançar.**
```

| # | Data/hora | Prompt de continuação |
|---|---|---|
| 5 | 2026-05-14 17:46:17 | `Ótimo. Vamos para o nível 2 (Container)` |
| 6 | 2026-05-14 17:48:29 | `Ótimo. Vamos para o nível 3 (Componente)` |
| 7 | 2026-05-14 17:54:14 | `Boa. Vamos para o nível 4 (Código)` |

---

#### Prompt 8 — Questionamento sobre a representação de nível 4
**2026-05-14 17:56:33**

```
No material de estudo consta que a representação a nível de código está mais relacionada à
estrutura de arquivos no diretório. Você gerou uma estrutura mais semelhante à classes UML.
Ambas estão corretas? Se sim, gere também um segundo arquivo C4 relacionado com a estrutura
do diretório.
```

---

#### Prompt 9 — Ajuste de visualização do diagrama
**2026-05-14 17:58:37**

```
Ficou muito pequeno. Está impossível visualizar. Separar em frontend e backend ou em outra
forma que facilite a visualização. Também quero uma visualização adicional na forma de
estrutura de diretório, conforme o exemplo da aula.
```

---

#### Prompt 10 — Pull Request
**2026-05-14 18:00:56**

```
Gere uma Pull Request
```

---

### `feature/backend-refactoring-acoes-fiis-compliance` — 2026-05-09/10/12 · Michele Oliveira e Alysson Girotto

> Branch de refatoração do backend para suportar ações e FIIs com lógicas de cálculo distintas, implementação de compliance e governança de dados.
>
> **Observação registrada por Michele Oliveira:** o Kiro não registrou alguns prompts que aconteceram durante bugs da ferramenta — momentos em que ele parava de funcionar e respondia apenas "Understand" sem continuar o trabalho. Esses prompts foram adicionados manualmente como registros retroativos.

#### Prompt 1 — Iniciar backend e criar banco de dados para testes
**2026-05-09 21:30:00**

```
Kiro, gostaria de rodar a pasta backend deste projeto, para trazer os dados e criar o banco.
Preciso testar o backend.
```

---

#### Prompt 2 — Proteger chave API da Anthropic
**2026-05-09 21:45:00**

```
Kiro, minha chave api da antropic não pode aparecer em nenhum arquivo.
Não pode subir para o github.
```

---

#### Prompt 3 — Popular banco com todos os tickers da B3 e analisar campos nulos
**2026-05-09 22:00:00**

```
Kiro, quero que você ajuste o codigo para trazer todos os tikers da B3 e ja criar o banco de
dados com todos os tikers existentes atualmente. Quero analisar o banco de dados gerado e os
campos nulos para ajustar os calculos para os casos de tikers com valores ausentes para
realização do calculo de avaliação fundamentalsta.
```

---

#### Prompt 4 — Escopo de refatoração: regras de negócio para ações e FIIs
**2026-05-09 22:30:00**

```
Os tikers e FIIs inativos vamos desconsiderar neste projeto. Adicione uma verificação no
codigo que faça esta checagem antes de puxar os dados para o banco. Mapeie os tikers e FIIs
que serão desconsiderados e faça um report.

net_income_growth_yoy: Vamos mudar a logica para trazer o histórico de DRE via yfinance,
mas antes verifique a disponibilidade real dos dados.

Vamos mudar o imput de metricas e indicadores usados para calcular o score dos ativos,
pois estamos analisando ações e fundos imobiliários:

**Para Ações:**
- P/L, ROE, Dívida Líquida/EBITDA, Margem Líquida, EV/EBITDA

**Para FIIs:**
- P/VP, Dividend Yield, Vacância (Física e Financeira), Cap Rate

O output deve ser igual para todos — mesma classificação de score para os dois tipos.
O plano é refatorar a lógica de negócios mantendo o mesmo padrão de saída.
```

---

#### Prompt 5 — Definição do escopo MVP para ações e FIIs
**2026-05-09 22:30:00**

```
Faz sentido prosseguir sem vacância e cap rate no MVP. Para um MVP de análise quantitativa
de FIIs e ações, os indicadores já disponíveis são suficientes para entregar valor.
Ações: usar Fundamentus como fonte principal. FIIs: usar exclusivamente yfinance.

Escopo MVP recomendado:
- Ações: preço, P/L, P/VP, ROE, EV/EBITDA, dívida líquida/EBITDA, margem líquida, DY, crescimento lucro YoY
- FIIs: preço, P/VP, P/L, DY, crescimento dividendos YoY, histórico de dividendos

Esta lógica de negócio deve ser atualizada em toda documentação do projeto.
```

---

#### Prompt 6 — Coluna de tipo do ativo no banco de dados
**2026-05-09 23:20:00**

```
Ótimo Kiro, guarde este resumo sobre os ajustes, vamos precisar dele. Mas me lembrei agora
que faltou um ajuste com relação ao banco de dados. Eu preciso que seja inserido na estrutura
da tabela (schema) uma coluna com o tipo do ticker, se é uma ação ou FII. Altere códigos,
a estrutura do db e a documentação onde explica esta questão de database.
```

---

#### Prompt 7 — Verificação de 3+ indicadores por ticker
**2026-05-09 23:20:00**

```
Kiro, se certifique que de todas os tikers (ações e fiis) estão sendo calculados o score
com pelo menos 3 indicadores disponíveis.
```

---

#### Prompt 8 — Script permanente de verificação de indicadores mínimos
**2026-05-10 00:30:00**

```
Kiro, eu quero que esta checagem de 3+ indicadores para todos os tikers se torne um script
fazendo parte do codigo. É importante fazer esta verificação a cada atualização dos dados.
Manter a lógica: analisar quais tikers tem menos de 3 indicadores, buscar nas fontes de
dados a possibilidade de trazer mais indicadores e, caso não seja possível, tentar realizar
cálculos com os indicadores disponíveis.
```

---

#### Prompt 9 — Estruturar compliance e governança de dados
**2026-05-10 08:00:00**

```
Agora nós vamos estruturar a parte de compliance e governança dos dados.
[Escopo: tudo — termos de uso, rastreabilidade, retenção, auditoria, conformidade com APIs]
```

---

#### Prompt 10 — Criar pasta `backend/reports` para relatórios
**2026-05-10 08:20:00**

```
Vamos criar uma pasta chamada report, e nesta pasta sera gerado e salvo todos os relatorios.
Insira nesta pasta o banco_analise_inativos.csv, relatorio_inativos.csv e outros relatórios
de compliance gerados também. Altere a documentação do projeto para esta nova ordem.
A pasta fica dentro de backend.
```

---

#### Prompt 11 — Abrir Pull Request para develop
**2026-05-10 08:35:00**

```
Agora eu quero que você analise o escopo do projeto sobre a estrutura correta de abrir um
pull request, devemos registrar tudo que fizemos, para nossos colegas do projeto fazerem a
análise crítica e aprovar ou não as mudanças. O PR vai ser aberto na branch "develop".
```

---

#### Prompt 12 — Registrar histórico de prompts no GitHub
**2026-05-10 08:50:00**

```
Kiro, faltou uma coisa, precisamos subir para o github o histórico de prompts que o hooks
logging está coletando, você fez isso? Precisamos registrar todo o escopo da nossa conversa
referente aos ajustes realizados, conforme a documentação specs.
```

---

#### Prompt 13 — Corrigir erro ao iniciar o backend (Alysson Girotto)
**2026-05-12 14:18:55**

```
Ao rodar o comando uvicorn backend.api.main:app --reload ocorreu o erro:
zsh: command not found: uvicorn
Como resolver? Preciso atualizar alguma instrução ou arquivo do projeto?
```

---

#### Prompt 14 — Corrigir ModuleNotFoundError no uvicorn (Alysson Girotto)
**2026-05-12 14:21:28**

```
Mesmo estando no diretório backend estou com o seguinte erro ao rodar o projeto:
ModuleNotFoundError: No module named 'backend'
Como posso resolver?
```

---

### `develop` — 2026-05-17 · Michele Oliveira

> Branch de integração, validação de dados, análise do banco e atualização de documentação de compliance.

| # | Data/hora | Prompt |
|---|---|---|
| 1 | 2026-05-17 16:23:45 | Verificação das etapas pendentes: testes quebrados, novos testes, análise do banco, coleção Postman |
| 2 | 2026-05-17 16:29:58 | Trazer dados de todas as ações e FIIs para o banco e calcular scores |
| 3 | 2026-05-17 17:28:38 | Esclarecer classificação de FIIs (setor Real Estate, não ticker com sufixo "11") |
| 4 | 2026-05-17 17:42:19 | Uso do campo `sector` do yfinance para discriminar FIIs (Real Estate) de ações (EQUITY) |
| 5 | 2026-05-17 18:31:25 | Atualizar documentação steering com os ajustes de dados |
| 6 | 2026-05-17 18:45:12 | Gerar relatório `.md` com dados de cobertura de indicadores de ações e FIIs |
| 7 | 2026-05-17 18:54:28 | Segunda conferência sobre testes com pytest e Postman |
| 8 | 2026-05-17 19:17:22 | Atualizar documentação de compliance: explicitar uso de valores supostos para indicadores nulos no cálculo do score |
| 9 | 2026-05-17 19:20:27 | Commit e abertura de PR conforme convenções do projeto |

---

### `feature/integracao-frontend-backend` — 2026-05-18/19 · Fábio José Pegoraro e Alysson Girotto

> Branch de integração do frontend com o backend, remoção de dados de mock e correção do README.

#### Prompt 1 — Integrar frontend ao backend (Fábio Pegoraro)
**2026-05-18 20:00:46**

```
Neste repositório temos o backend e o frontend em pastas separadas.
O backend está funcional. Fiz alguns testes utilizando o navegador através do swagger e os
dados do ticker estão sendo buscados em fontes externas conforme esperado.
O que precisa ser ajustado agora é o frontend que está rodando com dados de mock.
Faça os ajustes necessários no frontend para consumir o backend e tornar o sistema funcional,
não dependendo mais de mock.
```

---

#### Prompt 2 — Remover dados de mock do frontend (Fábio Pegoraro)
**2026-05-18 20:25:18**

```
Remova todos os dados de mock presentes no frontend.
A partir de agora, o frontend deve exibir apenas dados vindos do backend.
```

---

#### Prompt 3 — Corrigir README inconsistente (Alysson Girotto)
**2026-05-19 18:57:11**

```
O readme.md está inconsistente. Seguindo as instruções da configuração do backend a partir
do diretório backend eu não consegui rodar o projeto.
```

---

#### Prompt 4 — Atualizar README com instruções do frontend (Alysson Girotto)
**2026-05-19 19:02:52**

```
Considere que o frontend já foi implementado. Ajuste a documentação do readme.md relacionada
ao frontend.
```

---

### `feat/customizar-título-da-página-e-favicon` — 2026-05-19 · Alysson Girotto

> Branch para personalizar o título da aba do navegador e o favicon conforme a identidade visual do FundamentAI.

#### Prompt 1 — Título dinâmico e troca de favicon
**2026-05-19 19:28:17**

```
Durante os testes identifiquei que o título da aba do navegador está estático (exibindo
apenas o nome padrão do build do Vite ou "frontend") e o favicon ainda é o padrão do Vite.
Preciso atualizar o favicon para o logo da aplicação e fazer com que o título da aba
(`document.title`) mude dinamicamente conforme o usuário navega pelas páginas.

O que deve ser feito:
1. Explique onde substituir o favicon padrão do Vite pelo ícone oficial da aplicação.
   Se possível, implemente o ajuste.
2. Forneça uma solução limpa em React para gerenciar o título da página dinamicamente
   com base na rota atual. Padrão: "[Nome da Página] | FundamentAI".
   Exemplos:
   - Rota / → "Início | FundamentAI"
   - Rota /acoes → "Ações | FundamentAI"
   - Rota /fiis → "FIIs | FundamentAI"
```

---

#### Prompt 2 — Favicon ainda exibindo o padrão
**2026-05-19 19:31:46**

```
Ok. O ajuste no título das páginas está funcionando, porém o favicon ainda está exibindo
o padrão. Já limpei o cache e continua sendo exibido o anterior.
```

---

#### Prompt 3 — Apontar ícone correto para o favicon
**2026-05-19 19:35:10**

```
O ícone a ser exibido deve ser o mesmo exibido ao lado da logo na sidebar. Realmente o
favicon.svg está incorreto. Altere o favicon de acordo com a logo exibida no sistema.
Ícone ao lado do texto FundamentAI.
```

---

### `feat/implementar-página-404-not-found` — 2026-05-19 · Alysson Girotto

> Branch para implementar a página 404 customizada e alertas de "funcionalidade futura" para features do roadmap v2.

#### Prompt 1 — Página 404 e alertas de versão futura
**2026-05-19 20:00:00**

```
No momento atual do MVP do projeto, algumas páginas ainda não foram criadas e algumas
funcionalidades visuais pertencem ao roadmap da "Versão 2". Preciso implementar duas
abordagens de UX para lidar com isso de forma elegante.

O que deve ser feito:
1. **Página 404 (Not Found / Roadmap):**
   - Crie um componente `NotFound` com mensagem amigável e botão "Voltar para o Início".
   - Configure o React Router para que qualquer rota não mapeada renderize este componente.
   - Certifique-se de que `/favoritos`, links de "Saiba mais" e "Ver mais detalhes"
     apontem para caminhos que caiam nessa página.

2. **Alertas de "Futura Versão" (Feature Flags Visuais):**
   - Para elementos de UI sem lógica nesta versão, crie um feedback visual ao clique.
   - Ao clicar em: "Adicionar aos favoritos", ícone de notificações, "Comparar com"
   - Exibir: "Este recurso estará disponível em uma futura versão da plataforma."

Forneça: código do componente `NotFound`, configuração da rota de fallback e solução
para gerenciar os alertas. Verifique também outros locais onde os novos comportamentos
devem ser implementados.
```

---

### `feat/implementar-tratamento-de-retorno-sem-chave-anthropic` — 2026-05-19 · Fábio José Pegoraro

> Branch para tratar adequadamente o cenário em que a chave da API da Anthropic não está configurada.

#### Prompt 1 — Corrigir retorno quando chave Anthropic não está configurada
**2026-05-19 21:17:21**

```
No backend temos uma chave da Anthropic que pode ser configurada no arquivo .env na raiz
do projeto. No arquivo backend/api/routes/analysis.py verificamos se a chave está
configurada. Caso não esteja, o backend retorna um json padrão para o front com dados de
mock e estes dados estão sendo exibidos no frontend como se fosse o resultado retornado
pela Anthropic.
Preciso que, caso a chave não esteja configurada, o retorno do backend informe que a chave
não está configurada ao invés de dados de mock como está hoje.
```

---

#### Prompt 2 — Restringir chamada à IA apenas à aba "IA"
**2026-05-19 21:47:30**

```
Agora vamos ajustar o frontend. O retorno 503 da API está ocorrendo quando pesquiso por um
ticker na página principal do sistema sendo que deveria ocorrer somente se o usuário clica
a aba IA e a chave da Anthropic não está configurada.
Separe estas chamadas no frontend deixando a chamada com a chave da Anthropic apenas para
quando o usuário clicar na aba IA.
```

---

### `docs/preparação-para-entrega` — 2026-05-21 · Alysson Girotto

> Branch de documentação e preparação para entrega final do mini-projeto.

#### Prompt 1 — Separar User Stories do PRD em arquivo próprio
**2026-05-21 20:30:29**

```
Atue como um especialista em Documentação Técnica de Software.
Estou refatorando a documentação do repositório para a entrega final do mini-projeto.
Atualmente, o arquivo `PRD.md` está muito extenso porque contém tanto as definições de
produto quanto as User Stories detalhadas. Quero separar essas responsabilidades.

Instruções:
1. Crie um novo arquivo chamado `user_stories.md` e mova todas as User Stories completas
   para ele, mantendo a formatação markdown original.
2. Reescreva a seção de User Stories no `PRD.md`, removendo os detalhes longos e
   substituindo por um resumo executivo com link para `user_stories.md`.
3. Garanta que ambos os arquivos mantenham um tom profissional e bem estruturado.
```

---

#### Prompt 2 — Sugestões de diagramas UML
**2026-05-21 20:35:05**

```
Agora, gostaria que você atue como um Arquiteto de Software e Engenheiro de IA.
Preciso gerar um diagrama para a seção "Modelagem e Arquitetura" da documentação.
Além dos diagramas C4, eu preciso também gerar ao menos 1 diagrama UML.
Eu gostaria de sugestões de qual(is) diagrama(s) são relevantes dado o contexto do projeto.
Inicialmente eu gostaria de sugestões para posteriormente escolher o que deve ser gerado.
```

---

#### Prompt 3 — Gerar diagrama UML escolhido
**2026-05-21 20:36:20**

```
Ótimo. Eu gostaria apenas do item 1. Gere o diagrama em um formato legível e que esteja de
acordo com a especificação (readme.md e prd.md) e com o código fonte do projeto.
```

---

#### Prompt 4 — Preencher arquivo de apresentação final
**2026-05-21 20:49:42**

```
Eu adicionei no diretório docs/entrega 4 arquivos que devem ser preenchidos para documentar
o que foi feito no projeto.
Considerando o arquivo readme.md, PRD.md e outros arquivos adequados, preencha o arquivo
apresentacao-final.md.
No caso de dúvidas, questione por aqui ou então informe quais as pendências que precisam
ser respondidas. Não invente respostas.
```

---

#### Prompt 5 — Preencher arquivo de evidências
**2026-05-21 21:03:53**

```
Quero agora auxílio no preenchimento do arquivo evidencias.md.
Considere o que já foi especificado no arquivo apresentacao-final.md e nos demais arquivos.
Considere os links:
- https://github.com/IA-para-DEVs-SCTEC-T2/mini-projeto-fundamentAI/issues
- https://github.com/orgs/IA-para-DEVs-SCTEC-T2/projects/8
- https://github.com/IA-para-DEVs-SCTEC-T2/mini-projeto-fundamentAI/pulls
- https://github.com/IA-para-DEVs-SCTEC-T2/mini-projeto-fundamentAI/branches
Preencha somente o que tiver certeza. Gere um relatório do que precisará ser preenchido manualmente.
```

---

#### Prompt 6 — Corrigir testes falhando
**2026-05-21 21:21:36**

```
Eu gostaria de corrigir os testes que estão falhando.
```

---

#### Prompt 7 — Referenciar screenshots de testes nas evidências
**2026-05-21 21:34:12**

```
Ótimo, adicionei na pasta screenshots 3 novos arquivos com evidências de testes.
Atualize o arquivo de evidências para referenciar os novos arquivos.
```

---

#### Prompt 8 — Gerar versão final do arquivo de evidências
**2026-05-21 21:36:11**

```
Remova itens relacionados com ✅ resolvido no arquivo de evidencias.md.
Gere a versão final que será submetida para a revisão.
Me informe as alterações realizadas.
```

---

#### Prompt 9 — Referenciar demo nas evidências
**2026-05-21 21:43:44**

```
Eu adicionei o arquivo FundamentAI_Demo dentro de demo.
Atualize o arquivo evidencias.md para referenciar o novo arquivo.
```

---

#### Prompt 10 — Preencher arquivo links.md
**2026-05-21 21:46:07**

```
Agora, com base em tudo o que foi preenchido nos 2 arquivos anteriores, preencha o arquivo links.md.
```

---

#### Prompt 11 — Revisar checklist de entrega
**2026-05-21 21:51:16**

```
Agora revise o checklist-entrega.md e identifique o que precisa ser ajustado.
```

---

#### Prompt 12 — Criar este arquivo `docs/prompts.md`
**2026-05-21 21:56:41**

```
Agora eu quero criar, dentro de docs um novo arquivo prompts.md.
Primeiramente eu gostaria de incluir uma seção informando que no decorrer do projeto foi
implementado um hook para log automático dos prompts.
```

---

## Prompts de Design (UI/UX)

Os arquivos abaixo não são logs de interações com o Kiro, mas **bibliotecas de prompts** criadas para geração de wireframes e mockups em ferramentas de design com IA (Midjourney, DALL-E 3, Figma AI, v0.dev).

| Arquivo | Conteúdo |
|---|---|
| [`.kiro/prompt-logs/TELA1.md`](../.kiro/prompt-logs/TELA1.md) | 6 prompts de alta fidelidade para Home, Dashboard, Loading, Erro, Indicadores e Mobile; paleta de cores e identidade visual |
| [`.kiro/prompt-logs/TELA2.md`](../.kiro/prompt-logs/TELA2.md) | Segunda iteração: prompts para wireframes (grayscale) e mockups refinados; referências às imagens geradas |
| [`.kiro/prompt-logs/PROMPTSTELAS.md`](../.kiro/prompt-logs/PROMPTSTELAS.md) | Versão consolidada com prompts de wireframe (verde/roxo/laranja/amarelo) e mockup, mais roadmap visual de navegação (fluxo entre as 6 telas) |

> Os prompts de design estão em **inglês** — padrão que gera melhores resultados nas ferramentas de imagem. As interfaces resultantes foram criadas em **Português do Brasil**.
