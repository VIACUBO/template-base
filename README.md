# `VIACUBO/template-base` — Official TypeScript Project Template

[English](#-english) • [Português](#-português)

---

## 🌐 English

Official **VIACUBO** starter template for incubated TypeScript projects, pre-configured with strict software engineering quality gates, local Git hooks, continuous integration, Architecture Decision Records (ADRs), and Agentic AI governance from commit zero.

### 📦 Built-in Engineering Stack

- **Strict TypeScript:** `ES2023`, `NodeNext`, `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`
- **Formatting & Linting:** `.editorconfig` + `.gitattributes` (LF) + **Prettier** + **ESLint v9** (`typescript-eslint` strict)
- **Automated Testing & Coverage:** **Vitest** + `@vitest/coverage-v8` (`>= 80%` threshold)
- **Collaborative Git Guardrails (`Husky v9`):**
  - `pre-commit`: blocks direct commits on `main`, validates branch naming (`type/KEY-00-slug`), verifies SSH commit signing (`Verified`), and runs `lint-staged`
  - `commit-msg`: enforces English _Conventional Commits_ via `commitlint`
  - `pre-push`: runs `typecheck`, `test`, and `build`
- **CI & Security (`.github/workflows/ci.yml`):** validates PR title/branch, audits dependencies (`npm audit`), and runs Prettier, ESLint, Typecheck, Vitest Coverage, and Build alongside GitHub **Secret Push Protection**, **CodeQL** & **Dependabot**
- **Agentic AI & Governance:** [`AGENTS.md`](./AGENTS.md), [`docs/adr/0000-template.md`](./docs/adr/0000-template.md), [`.github/CODEOWNERS`](./.github/CODEOWNERS) (supporting Tech Lead role rotation), and [Proprietary View-Only License](./LICENSE)

### 🚀 Quick Start

```bash
cp .env.example .env
npm install
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

---

## 🇧🇷 Português

Template oficial da **VIACUBO** para criação padronizada de projetos incubados em TypeScript, já equipado com portões automáticos de qualidade, Git Hooks colaborativos, CI/CD, registro de decisões arquiteturais (ADRs) e governança de desenvolvimento agêntico.

### 📦 O que já vem configurado

- **TypeScript Estrito:** `ES2023`, `NodeNext`, `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`
- **Padronização e Análise Estática:** `.editorconfig` + `.gitattributes` (LF) + **Prettier** + **ESLint v9** (`typescript-eslint` estrito)
- **Testes e Cobertura:** **Vitest** + `@vitest/coverage-v8` (meta mínima `>= 80%`)
- **Travas Locais de Qualidade Colaborativa (`Husky v9`):**
  - `pre-commit`: bloqueia commit direto na `main`, valida o padrão da branch (`tipo/CHAVE-00-slug`), exige assinatura criptográfica SSH (`Verified`) e executa `lint-staged`
  - `commit-msg`: valida _Conventional Commits_ em inglês via `commitlint`
  - `pre-push`: executa `typecheck`, `test` e `build` antes do envio
- **CI e DevSecOps (`.github/workflows/ci.yml`):** valida título do PR e branch, audita vulnerabilidades (`npm audit`) e executa Prettier, ESLint, Typecheck, Vitest Coverage e Build em conjunto com **Secret Push Protection**, **CodeQL** e **Dependabot**
- **Governança de IA, ADRs e Rodízio de Tech Lead:** [`AGENTS.md`](./AGENTS.md), [`docs/adr/0000-template.md`](./docs/adr/0000-template.md), [`.github/CODEOWNERS`](./.github/CODEOWNERS) e [Licença Proprietária View-Only](./LICENSE)

Consulte o [`CONTRIBUTING.md`](https://github.com/VIACUBO/.github/blob/main/CONTRIBUTING.md) oficial da organização para o guia completo de fluxo Git, configuração de assinatura SSH e política de uso criterioso de IA.
