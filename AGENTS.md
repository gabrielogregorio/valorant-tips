# Instruções para agentes (e para quem programa aqui)

Front do Valorant Tips: Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, React Query, react-hook-form + zod, zustand, Vitest, Playwright. Node 24 e pnpm 10.

Estas regras são o padrão do projeto, não sugestão. Valem para código novo; código antigo é ajustado quando a mudança já estava no escopo, nunca de forma oportunista.

## Skills

Verifique se as skills abaixo existem. Se faltar alguma, avise e pare. Use só as que ajudam na tarefa.

- frontend-dev-guidelines
- nextjs-best-practices
- frontend-security-coder
- javascript-testing-patterns
- e2e-testing-patterns
- accessibility-compliance-accessibility-audit
- documentation
- commit

## Antes de começar

- Gerenciador: **pnpm** (`pnpm install`, `pnpm dev`, `pnpm test`). Scripts ficam no `package.json`, não espalhados em outros arquivos.
- Antes de escrever código "moderno" ou "antigo" para uma biblioteca, confira a versão no `package.json`. A API pode não existir na versão instalada.
- Contexto, quando precisar: `package.json`, `docs/adr/`, `tsconfig.json`, `eslint.config.mjs`, `src/app/tailwind.css`.
- **Proibido ler:** lockfiles (`pnpm-lock.yaml`), logs, `node_modules/`, `.next/`, `coverage/`, `test-results/`, `playwright-report/`. Se a tarefa exigir ler mais de 20 arquivos, peça confirmação.

## Variáveis de ambiente

- Toda leitura de ambiente passa por `src/shared/envs/index.ts`. O lint recusa `process.env` fora dele.
- `NEXT_PUBLIC_*` é embutida no bundle no **build**, não lida em runtime. Variável nova precisa existir em:
  1. `src/shared/envs/index.ts` (lida literalmente, `process.env.NEXT_PUBLIC_X`, para o Next substituir);
  2. `.env.example` e `.env.test`;
  3. o ambiente do deploy (Vercel) e o `env` do `.github/workflows/ci.yml`, se o build do CI precisar dela.
- `API_INTERNAL_HOST` é só do servidor: dentro do Docker a API não está em `localhost`. Fora do Docker, deixe vazio.

## Dependências e cadeia de suprimentos

- **Versão exata** no `package.json`, sem `^` nem `~` (o `savePrefix: ''` do `pnpm-workspace.yaml` já grava assim). O `pnpm-lock.yaml` guarda o hash de integridade de cada pacote; CI e Docker instalam com `--frozen-lockfile`.
- **Prazo mínimo de 3 dias** (`minimumReleaseAge: 4320` no `pnpm-workspace.yaml`): o pnpm recusa versão publicada há menos tempo. Pacote comprometido costuma ser retirado nesse intervalo. Para atualizar, use a versão mais nova que já tem 3 dias. Exceção (correção de segurança urgente) entra em `minimumReleaseAgeExclude`, com o motivo no PR.
- **Actions do GitHub presas pelo SHA completo do commit**, com a versão em comentário: `uses: actions/checkout@<sha> # v7.0.1`. Nunca `@v7` nem `@main`. Ao atualizar, resolva o SHA da tag nova (`git ls-remote https://github.com/<dono>/<action> refs/tags/<tag>`).
- **Imagens Docker presas pelo digest**: `FROM node:24-slim@sha256:...`. Ao atualizar, pegue o digest novo com `docker buildx imagetools inspect <imagem:tag>`.
- Vulnerabilidade em dependência transitiva se resolve com `pnpm.overrides` apontando para a versão corrigida exata, e `pnpm audit` precisa sair limpo.
- Qualidade é local: ESLint (com `eslint-plugin-sonarjs`), Prettier, `tsc` e limite mínimo de cobertura no `vitest.config.ts`. Não há serviço externo de análise. Quando a cobertura subir, suba o limite junto.

## Arquitetura

- **Componentes visuais genéricos** em `src/components/{atoms,molecules,organisms}` (Atomic Design, ADR 013). Não conhecem o domínio.
- **Funcionalidades** em `src/features/<dominio>/<Componente>`: componentes, hook controlador do formulário (`use<Nome>Controller.ts`) e `validationSchema.ts` da própria feature.
- **Transversal** em `src/shared` (hooks de dados, stores, schemas da API, tipos) e `src/libs` (wrappers de bibliotecas: cliente HTTP, cookies, i18n, React Query).
- **Componente é o `index.tsx` da pasta dele.** Proibido arquivo que só reexporta (`export … from`): quem consome importa direto do arquivo dono. Tipo mora no arquivo dono e não é reexportado por outro arquivo.
- Imports pelos aliases do `tsconfig.json` (`@/atoms`, `@/molecules`, `@/organisms`, `@/shared`, `@/libs`, `@Features`). Relativo só para vizinho direto (`./`).
- **Rota privada nova** fica sob `src/app/admin/`, que o `src/proxy.ts` protege. Rota privada fora de `/admin` precisa entrar no `matcher` do proxy.

## Dados da API

- Requisição só pelo cliente `api` (`src/libs/api.ts`). Ele injeta o token, padroniza erros (`ApiError` com `error` e `message`) e manda para o Sentry só erro 5xx ou de rede.
- **Toda resposta passa por um schema zod na fronteira** (`src/shared/schemas/apiSchemas.ts`) antes de chegar na tela. Se a API renomear um campo, o erro aparece ali, num lugar só, e não como `undefined` espalhado pelos componentes. Componente nunca lê campo cru da resposta.
- Campo booleano vindo da API: intenção positiva com `=== true` (só o booleano `true` conta); intenção negativa com `!campo`. Evite `!== false` e "truthy solto" sobre dado externo.
- Dado de servidor fica no React Query. Estado de cliente compartilhado entre componentes fica numa store zustand. Assine só o que usa: `useXStore((state) => state.campo)`. Store sem seletor re-renderiza a cada mudança, e o lint recusa.
- Total ou contagem que a API já manda pronta é usado como veio. Refazer a conta no front cria uma segunda versão do mesmo número.

## Formulários

Schema zod ao lado do hook controlador, e react-hook-form com `zodResolver`:

```ts
// validationSchema.ts
export const loginFormSchema = z.object({
  username: z.string({ message: 'Digite o seu nome de usuário' }),
  password: z.string({ message: 'Informe uma senha' }),
});

export type LoginFormInterface = z.infer<typeof loginFormSchema>;
```

```ts
// useLoginAccountFormController.ts
const { handleSubmit, control, formState } = useForm<LoginFormInterface>({
  resolver: zodResolver(loginFormSchema),
  mode: 'onChange',
  reValidateMode: 'onBlur',
});
```

`mode: 'onChange'`: entrar e sair de um campo vazio não acusa erro; o erro aparece quando a pessoa digita algo inválido, e o envio valida tudo. Passe `control` aos campos filhos. Para ler um valor de forma reativa use `useWatch`; dentro de efeito, `getValues`.

## Regras de código

O lint (`pnpm lint`) trava a maior parte destas.

- `if`, `for` e `else` sempre com chaves. Bloco com mais de uma instrução sempre em várias linhas.
- Linha em branco depois de um bloco `{ }` e antes do `return`, separando os grupos lógicos.
- Early return em vez de `else` depois de `return`. No máximo 3 níveis de `if`; passou disso, extraia uma função com nome.
- **Nada de número ou lista mágica inline.** Constante com nome e unidade (`STALE_TIME_IN_MS`, `MAX_STEPS_PER_POST`). Se o número é regra de negócio (limiar, faixa), vira função testável.
- Nomes descritivos em callbacks e laços: `posts.map((post) => …)`, nunca `(p)`, `(s)`, `(e)`. Parâmetro sem uso começa com `_`.
- Sem `any`, sem `!` (non-null assertion), sem `@ts-ignore`. Use `unknown` + checagem, genéricos ou união.
- Sem cast de componente para calar o tsc (`as ComponentType<any>`). Se o tsc reclama, o erro é a informação: corrija a causa.
- Sem function overloads e sem IIFE: prefira união de tipos ou duas funções com nomes distintos.
- Booleanos com leitura positiva: em vez de `!isNew ? ação : undefined`, crie `isOld`, `canEdit`, `shouldShow`.
- Componente que cresceu (mais de duas props, estado ou efeitos) ganha `type <NomeDoComponente>Props` acima dele.
- **Todo `<button>` que não envia formulário tem `type="button"`.** O padrão do HTML é `submit`.
- `key` de lista é a identidade estável do item (`item.id`), nunca o índice. Não troque `key` para forçar remontagem ou reanimar.
- Imagem pelo wrapper `@/libs/image` (`next/image`) e link interno por `next/link`.
- Nada de `console.log`; `console.warn` e `console.error` só onde há tratamento real.
- Nunca use o travessão longo (U+2014) em código, texto de tela ou docs: use hífen (-).

### Tailwind

- Espaço vem de cima: use `mt`/`pt` e `gap`, nunca `mb`/`pb` para afastar o elemento de baixo.
- Cores só do tema (`src/app/tailwind.css`), nunca cor arbitrária (`text-[#123456]`).
- Não guarde classes em constante (`const CARD = 'p-4 …'`): o autocomplete do Tailwind deixa de funcionar. Classe repetida vira função ou fica inline. Para combinar classes use `tailwindMerge` (`@/libs/mergeClasses`).
- Animação de entrada (`animate-fadeIn…`) fica no próprio elemento que monta, com `key` estável.

### Comentários

Comentário é exceção para o que o código não consegue dizer, não muleta.

- Antes de comentar, tente deixar óbvio no código: nome melhor, função extraída, early return.
- Nome bom mata o comentário: não escreva os dois.
- O comentário descreve o código final, nunca o caminho até ele ("removido", "antes era", "agora usa"). Histórico vai no commit, no PR ou num ADR.
- Fica só o que explica comportamento não óbvio, contrato com a API, workaround ou restrição de segurança.
- Nada de bloco de comentário no topo de arquivo de teste.

## Testes

Unitários (Vitest + Testing Library + axe-core) ficam **ao lado** do arquivo testado, como `*.spec.tsx`. E2E (Playwright) ficam em `tests/e2e`, e BDD em `tests/bdd`.

### Que bateria rodar

Rode o que a mudança pode quebrar, não tudo por reflexo:

| Mudança                                          | Rodar                                              |
| ------------------------------------------------ | -------------------------------------------------- |
| Lint, formatação, comentário, renomear constante | `pnpm lint`                                        |
| Lógica de função, hook ou componente             | `pnpm lint` + `pnpm test` do escopo                |
| Fluxo de tela, rota, requisição, contrato da API | os anteriores + `pnpm test:e2e` dos specs afetados |

Ao criar um teste, devolva o comando para validar localmente.

### Qualidade do teste

A pergunta não é "essa linha rodou?" e sim "se eu injetar um bug aqui, algum teste quebra?".

- Asserte o valor do comportamento, não a existência: `toHaveTextContent('3 falhas')`, não só `toBeInTheDocument()`.
- Pense no mutante: se inverter um `if` ou trocar `>` por `>=` não quebra o teste, ele é decoração. Teste a fronteira.
- Sem número mágico em teste: importe a constante real do arquivo testado.
- Cubra o caminho de erro (401, 422, 500) e o efeito negado (a requisição que não deve sair, o botão que não deve aparecer).
- Comportamento, não implementação: busque por papel e rótulo (`getByRole`, `getByLabelText`); `getByTestId` é último recurso. Classe CSS só entra quando a classe **é** o comportamento (a variante de um componente).
- Um cenário por teste, com nome que descreve o cenário. Variações com `it.each`, sem `if`/`for` no corpo.
- Não teste casca fina de biblioteca (hook que só repassa config ao React Query). Extraia a decisão para uma função pura e teste ela.
- Teste que não pode falhar não deve existir.

### Interação e tempo

- **`userEvent` é o padrão** (o que uma pessoa faz); `fireEvent` só para o que o navegador ou o sistema faz (`scroll`, `resize`, `load`, evento `storage`). `userEvent.setup()` antes do `render`, e todo método com `await`.
- Teste com data absoluta e janela relativa ("expira em 7 dias") congela o relógio: `vi.useFakeTimers()` + `vi.setSystemTime(...)`. Com timers falsos, `userEvent.setup({ advanceTimers: vi.advanceTimersByTime })`. Melhor ainda: a função recebe `now` como parâmetro.
- Os mocks são restaurados entre testes (`restoreMocks` no `vitest.config.ts`): mock vai dentro do teste ou do `beforeEach`, não solto no topo do arquivo.

### E2E

- O Playwright sobe o front em modo dev e uma API falsa (`tests/e2e/mock-server.js`, porta 4444). Dados de teste que se repetem ficam num lugar só, para a API falsa e o teste usarem os mesmos ids.
- Para interceptar uma requisição específica dentro do teste, use `page.route()`; para conferir o corpo enviado, capture com `route.request().postDataJSON()` e espere com `expect.poll`.
- Comentários de passo curtos e em minúsculas (`// abre o modal de sugestão`). Nomes descritivos, nunca uma letra.
- Depurar: `pnpm test:e2e --debug`, ou o trace em `test-results/` com `pnpm playwright show-trace`.

### Larguras de tela

Mudou layout? Confira antes do PR, no mínimo em **1280x720** (notebook, onde os defeitos aparecem primeiro), e também em 375px (celular) e 1440px+. O print no PR é a prova.

## Git

- Nada de rebase, reset ou push forçado. Não faça push na `main`. Em conflito, peça ajuda.
- Commits seguem Conventional Commits (o commitlint valida). O hook de pre-commit roda só formatação e lint; teste, auditoria e build ficam no CI.
- Ordem de apagar arquivo ou trabalho não commitado: avise antes.
