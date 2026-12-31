import { render, screen } from '@/libs/test-utils/test-utils';
import { formatI18n } from '@/libs/i18n';
import { a11yValidations } from '@/libs/test-utils/a11y';
import { NotFound } from '.';

describe('NotFound', () => {
  it('mostra a mensagem e a imagem traduzidas', async () => {
    const { container } = render(<NotFound className="custom-class" />);

    expect(screen.getByText(formatI18n('message.notFoundKillJoy'))).toBeInTheDocument();
    expect(screen.getByAltText(formatI18n('alt.kjUsingNotebookKingdom'))).toBeInTheDocument();
    expect(screen.getByTestId('not-found')).toHaveClass('custom-class');

    expect(await a11yValidations(container)).toHaveNoViolations();
  });
});
