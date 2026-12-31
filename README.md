<div align="center">

# Valorant tips

![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Testing-Library](https://img.shields.io/badge/-TestingLibrary-%23E33332?style=for-the-badge&logo=testing-library&logoColor=white)
![Playwright](https://img.shields.io/badge/-playwright-%232EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![Vitest](https://img.shields.io/badge/-vitest-%236E9F18?style=for-the-badge&logo=vitest&logoColor=white)

</div>

<div align="center">

[![Codacy Badge](https://app.codacy.com/project/badge/Grade/aa7397922b484be6943daaa86f16f919)](https://www.codacy.com/gh/gabrielogregorio/valorant-tips/dashboard?utm_source=github.com&utm_medium=referral&utm_content=gabrielogregorio/valorant-tips&utm_campaign=Badge_Grade)
[![Codacy Badge](https://app.codacy.com/project/badge/Coverage/aa7397922b484be6943daaa86f16f919)](https://www.codacy.com/gh/gabrielogregorio/valorant-tips/dashboard?utm_source=github.com&utm_medium=referral&utm_content=gabrielogregorio/valorant-tips&utm_campaign=Badge_Coverage)

</div>

<div align="center">

![issues open](https://img.shields.io/github/issues/gabrielogregorio/valorant-tips.svg)
![issues closed](https://img.shields.io/github/issues-closed/gabrielogregorio/valorant-tips.svg)
![PR's open](https://img.shields.io/github/issues-pr/gabrielogregorio/valorant-tips.svg)
![PR's closed](https://img.shields.io/github/issues-pr-closed/gabrielogregorio/valorant-tips.svg)

kamban do projeto https://github.com/users/gabrielogregorio/projects/14

</div>

<div align="center">

<a href="https://valorant-tips.vercel.app/" target="blank">Access blog</a>

</div>

## Introduction this project

This project was developed using NextJs, Typescript and api is available at [vavatips-backend](https://github.com/gabrielogregorio/valorant-tips-api).

Access [Valorant tips](https://valorant-tips.vercel.app/).

![](/home.png)

## Badges

![GitHub stars](https://img.shields.io/github/stars/gabrielogregorio/vavatips-frontend)
![GitHub last commit](https://img.shields.io/github/last-commit/gabrielogregorio/vavatips-frontend?style=flat-square)
![GitHub contributors](https://img.shields.io/github/contributors/gabrielogregorio/vavatips-frontend)
![GitHub language count](https://img.shields.io/github/languages/count/gabrielogregorio/vavatips-frontend)
![GitHub repo size](https://img.shields.io/github/repo-size/gabrielogregorio/vavatips-frontend) [![Codacy Badge](https://app.codacy.com/project/badge/Grade/aa7397922b484be6943daaa86f16f919)](https://www.codacy.com/gh/gabrielogregorio/valorant-tips/dashboard?utm_source=github.com&utm_medium=referral&utm_content=gabrielogregorio/valorant-tips&utm_campaign=Badge_Grade)

## Run Project for development

Requirements: **Node.js 24** (see `.nvmrc`) and **pnpm 10** (`corepack enable`).

1. Start the API, available in the [valorant-tips-api](https://github.com/gabrielogregorio/valorant-tips-api) repository (`make dev`, port 3333).
2. Create a `.env` file based on `.env.example`.
3. Install and run:

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Contributing with project

Read [Contributing.md](CONTRIBUTING.md)

## Available scripts

```bash
pnpm dev              # development mode
pnpm build && pnpm start

pnpm lint             # ESLint + TypeScript
pnpm format           # Prettier
pnpm audit            # dependency audit (high and critical)

pnpm test             # unit tests (Vitest + Testing Library + axe-core)
pnpm test:coverage
pnpm test:e2e         # end-to-end tests (Playwright, with a mock API on port 4444)
pnpm test:a11y        # accessibility tests tagged @a11y
pnpm test:bdd         # BDD scenarios (playwright-bdd)
```

## Quality

The CI (`.github/workflows/ci.yml`) runs format, lint, audit, build, unit, e2e and BDD tests, and sends coverage to SonarQube Cloud and Codacy.
