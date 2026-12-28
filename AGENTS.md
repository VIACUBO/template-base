# AGENTS.md — Diretrizes para Agentes de IA (VIACUBO)

Este documento instrui assistentes e agentes de desenvolvimento (Antigravity, Claude Code, Cursor, GitHub Copilot, Gemini, Codex, etc.) operando neste repositório da **VIACUBO**.

## 1. Visão e Contexto Arquitetural

- _(Ao criar um novo projeto a partir deste template, descreva aqui em 3 a 6 linhas o domínio do produto, camadas da arquitetura, módulos principais e integrações externas)._

## 2. Política Bilíngue Obrigatória

- **Inglês Técnico:** Todo código-fonte (identificadores, tipos, interfaces, funções, variáveis, logs), comentários curtos inline, nomes de branches (`feat/VIA-12-short-slug`), mensagens de commit (_Conventional Commits_) e títulos de Pull Request (`feat(scope): summary [VIA-12]`) devem ser escritos **em inglês**.
- **Bilíngue (EN + PT-BR):** Arquivos `README.md`.
- **Português:** Documentações longas e complexas (`AGENTS.md`, ADRs em `docs/adr/`, especificações detalhadas de domínio).

## 3. Portões Obrigatórios de Qualidade (Execute Antes de Concluir)

Antes de considerar qualquer tarefa pronta ou abrir/atualizar um Pull Request, execute e garanta saída 100% limpa em todos os comandos abaixo:

1. `npm run format:check` _(ou `npm run format` para normalizar com Prettier)_
2. `npm run lint` _(ESLint v9 + `typescript-eslint` strict, zero warnings/errors)_
3. `npm run typecheck` _(TypeScript `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`)_
4. `npm run test:coverage` _(Vitest — toda nova regra de negócio ou correção de bug exige testes automatizados)_
5. `npm run build` _(compilação limpa para produção em `dist/`)_

## 4. Padrões de Engenharia, Escopo e Rodízio de Tech Lead

- **Proibido commitar na `main`:** Trabalhe sempre em branch curta `<type>/<JIRA_KEY>-<kebab-slug>`. Nunca utilize `--no-verify` para contornar os hooks do Husky (`pre-commit`, `commit-msg`, `pre-push`).
- **PRs Coesos e Explicáveis:** Mantenha Pull Requests pequenos e focados em uma única responsabilidade (idealmente `< 300–400` linhas alteradas), priorizando clareza e manutenibilidade para que o autor humano compreenda e saiba explicar cada linha na revisão com o **Tech Lead** do ciclo ou **CEOs**.
- **Tipagem Estrita:** Proibido usar `any` ou asserções inseguras (`as unknown as`); valide sempre entradas externas nas fronteiras da aplicação.
- **Decisões Arquiteturais:** Inclusão de novas bibliotecas estruturais, mudanças de modelo de dados ou padrões arquiteturais exigem criação de um ADR em `docs/adr/`.

## 5. Segurança, Privacidade (LGPD) e Propriedade Intelectual

- **Zero Segredos:** Jamais leia, exponha, hardcode ou versione arquivos `.env`, chaves privadas, tokens ou dados pessoais reais. Use exclusivamente `.env.example` com placeholders fictícios.
- **Propriedade Intelectual:** Todo código deste repositório é regido pela [Licença Proprietária View-Only](./LICENSE) da VIACUBO e de seus Colaboradores. Nunca incorpore trechos proprietários de terceiros sem licença compatível.
