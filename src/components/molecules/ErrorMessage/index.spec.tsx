import { ErrorMessage } from '.';
import { a11yValidations } from '@/libs/test-utils/a11y';
import { render, screen } from '@/libs/test-utils/test-utils';

describe('ErrorMessage', () => {
  it('mostra a mensagem num alerta acessível', async () => {
    const { container } = render(<ErrorMessage text="ExampleErrorMessage" />);

    const component = screen.getByRole('alert');

    expect(await a11yValidations(container)).toHaveNoViolations();

    expect(component).toHaveTextContent('ExampleErrorMessage');
  });
});
