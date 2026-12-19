# Template Base — VIACUBO

Repositório template oficial da **VIACUBO** para iniciar novos projetos TypeScript com padrões de engenharia, governança de IA, decisões arquiteturais (ADRs) e integração contínua configurados desde o primeiro commit.

## 📦 O que já vem configurado

- **TypeScript estrito** (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`)
- **Padronização de código:** `.editorconfig` + Prettier (`npm run lint` / `npm run format`)
- **Testes automatizados nativos:** Node.js Test Runner (`npm test`)
- **Pipeline de CI (`.github/workflows/ci.yml`):** roda `lint` → `typecheck` → `test` → `build` em todo Pull Request e push na `main`
- **Governança de Agentes de IA:** [`AGENTS.md`](./AGENTS.md)
- **Registro de Decisões Arquiteturais:** [`docs/adr/0000-template.md`](./docs/adr/0000-template.md)
- **Revisão da Squad:** [`.github/CODEOWNERS`](./.github/CODEOWNERS) + herança automática dos templates de PR/Issue e `CONTRIBUTING.md` de `VIACUBO/.github`

## 🚀 Como rodar localmente (< 5 minutos)

```bash
cp .env.example .env
npm install
npm run lint
npm run typecheck
npm test
npm run build
```

## 👥 Contribuidores (Squad VIACUBO)

Consulte o [`CONTRIBUTING.md`](https://github.com/VIACUBO/.github/blob/main/CONTRIBUTING.md) para o fluxo Git (`tipo/CHAVE-00-descricao`), Conventional Commits e Política de Uso de IA.
