import axe from 'axe-core';

// Roda o axe-core direto (sem jest-axe). Use com o matcher toHaveNoViolations do vitest.setup.ts.
export const a11yValidations = (container: Element) =>
  axe.run(container, {
    // "region" exige landmarks da página inteira; não faz sentido num componente isolado.
    rules: { region: { enabled: false } },
  });
