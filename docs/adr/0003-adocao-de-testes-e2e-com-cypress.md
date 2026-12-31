# ADR 003: Adoção de Testes E2E com Cypress

> **Status: substituído** pelo [ADR 016](0016-node-24-playwright-vitest-sem-storybook.md) em 2026-12-31. Mantido como registro histórico.

**Data:** 2022-01

## Contexto

Testes unitários não cobriam bem fluxos reais da aplicação.

## Decisão

Adotar Cypress para validar jornadas ponta a ponta.

## Consequências

Maior confiança em fluxos críticos; suite mais lenta e mais custosa de manter.
