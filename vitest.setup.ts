import '@testing-library/jest-dom/vitest';
import type { AxeResults } from 'axe-core';
import { expect } from 'vitest';

expect.extend({
  toHaveNoViolations(results: AxeResults) {
    const { violations } = results;

    return {
      pass: violations.length === 0,
      message: () =>
        violations.length === 0
          ? 'Esperava violações de acessibilidade, mas não houve nenhuma'
          : violations.map((item) => `${item.id}: ${item.help} (${item.nodes.length} nós)`).join('\n'),
    };
  },
});

declare module 'vitest' {
  interface Matchers {
    toHaveNoViolations: () => void;
  }
}
