# AGENTS.md — Diretrizes para Agentes de IA (VIACUBO)

Este arquivo orienta assistentes e agentes de codificação (Claude Code, Cursor, GitHub Copilot, Gemini, Codex, etc.) neste repositório.

## 1. Visão e Arquitetura

- Descreva aqui em 3–5 linhas o domínio deste projeto, módulos principais e onde ficam regras de negócio, rotas/componentes e banco de dados.

## 2. Comandos Obrigatórios Antes de Concluir uma Tarefa

Sempre execute e valide antes de abrir ou atualizar um Pull Request:

- `npm run lint` (ou `npm run format` para corrigir formatação)
- `npm run typecheck` (TypeScript em modo estrito, zero `any` implícito)
- `npm test` (toda regra de negócio nova exige teste automatizado)
- `npm run build`

## 3. Padrões de Código e Escopo

- **Uma responsabilidade por PR:** mantenha diffs enxutos (idealmente < 300–400 linhas alteradas) vinculados ao card do Jira (`tipo/CHAVE-00-descricao`).
- **Tipagem estrita:** evite `any` e asserções inseguras (`as unknown as`); valide entradas externas na fronteira do sistema.
- **Clareza > Magia:** escreva código legível que o autor humano do PR consiga explicar integralmente durante o Code Review.

## 4. Segurança e Restrições Estritas

- **NUNCA** leia, exponha, hardcode ou comite `.env`, tokens, chaves privadas ou dados pessoais/sensíveis reais de clientes (LGPD).
- Utilize sempre `.env.example` com valores fictícios documentados.
- Mudanças arquiteturais significativas (nova dependência core, mudança de schema ou infraestrutura) exigem registro em `docs/adr/`.
