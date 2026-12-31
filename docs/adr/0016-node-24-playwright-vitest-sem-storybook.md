# ADR 016: Node 24, Playwright, Vitest puro e saída do Storybook

**Data:** 2026-12-31

## Contexto

Várias decisões antigas não batiam mais com o código: o ADR 003 falava em Cypress, mas os testes ponta a ponta já eram Playwright; o ADR 009 falava em ESLint em CJS, mas a configuração já era flat (`.mjs`); o Storybook (ADRs 004 e 011) exigia uma pilha própria de dependências (addons, Chromatic, Vitest em navegador) para pouco uso; e restos de Jest (`jest-axe`, `@types/jest`, polyfill de `jest.fn`) conviviam com o Vitest. O build estava travado de propósito (`cause_error`) e o CI não rodava build.

## Decisão

- **Node 24** em `engines`, `.nvmrc`, Docker e CI; `packageManager` fixa o pnpm.
- **Playwright** é a ferramenta de testes ponta a ponta, de acessibilidade (`@axe-core/playwright`) e BDD (`playwright-bdd`). Substitui o ADR 003. No CI roda só no Chromium.
- **Vitest puro** para testes unitários; acessibilidade de componentes com `axe-core` e matcher próprio. Nada de Jest.
- **Storybook removido** (substitui os ADRs 004 e 011). Os componentes continuam em atomic design; a documentação visual sai do repositório.
- **ESLint 9 flat** (`eslint.config.mjs`, substitui o ADR 009). O ESLint 10 entra quando os plugins internos do `eslint-config-next` aceitarem.
- **Bibliotecas:** `framer-motion` → `motion`; `swr` sai (React Query já cobre); `@radix-ui/*` avulsos → pacote único `radix-ui`; `zustand` para o estado de posts salvos/testados; `clsx` + `tailwind-merge` para classes; React Query Devtools no desenvolvimento.
- **Segurança e correção:** `src/proxy.ts` protege `/admin` no servidor; o layout do admin busca o usuário real na API; logout funcional; Sentry inicializado por `instrumentation.ts`; variáveis de ambiente só por `src/shared/envs` (regra de lint `no-restricted-properties`).
- **CI único** (`.github/workflows/ci.yml`) com format, lint, audit, build e testes. **Sem SonarQube Cloud nem Codacy**: a análise estática roda local pelo ESLint (`eslint-plugin-sonarjs`), e a cobertura tem limite mínimo no próprio Vitest.
- **Cadeia de suprimentos:** dependências com versão exata, `minimumReleaseAge` de 3 dias no `pnpm-workspace.yaml` (pacote recém-publicado não entra) e actions do GitHub presas pelo SHA do commit.

## Consequências

- Menos dependências e auditoria zerada.
- Quem quiser ver componentes isolados usa os testes e as próprias telas; não há mais Storybook publicado no GitHub Pages.
