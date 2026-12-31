// Erro no formato padrão da API: { error: CODIGO, message: texto legível }.
export class ApiError extends Error {
  public readonly error: string;

  public readonly status: number;

  constructor(message: string, error: string, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.error = error;
    this.status = status;
  }
}
