import { z } from 'zod';

// Fronteira com a API: toda resposta passa por aqui antes de chegar na tela.
// Se o contrato mudar (campo renomeado, tipo diferente), o erro aparece neste ponto,
// e não como um "undefined" silencioso espalhado pelos componentes.

const imageUrlSchema = z.string().catch('');

export const agentSchema = z.object({
  id: z.string(),
  name: z.string(),
  imageUrl: imageUrlSchema,
});

export const mapSchema = z.object({
  id: z.string(),
  name: z.string(),
  imageUrl: imageUrlSchema,
});

export const postStepSchema = z.object({
  id: z.string(),
  description: z.string(),
  imageUrl: imageUrlSchema,
});

export const postAuthorSchema = z.object({
  id: z.string(),
  username: z.string(),
  imageUrl: imageUrlSchema,
});

export const postSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().catch(''),
  agents: z.array(agentSchema).catch([]),
  maps: z.array(mapSchema).catch([]),
  steps: z.array(postStepSchema).catch([]),
  authors: z.array(postAuthorSchema).catch([]),
});

export type AgentType = z.infer<typeof agentSchema>;
export type MapsType = z.infer<typeof mapSchema>;
export type PostsServiceType = z.infer<typeof postSchema>;

// Algumas rotas respondem { data, meta } e outras o valor puro.
export const unwrapApiEnvelope = (body: unknown): unknown =>
  body && typeof body === 'object' && 'data' in body ? (body as { data: unknown }).data : body;

export const parseApiList = <T extends z.ZodType>(schema: T, body: unknown): z.infer<T>[] =>
  z.array(schema).parse(unwrapApiEnvelope(body));
