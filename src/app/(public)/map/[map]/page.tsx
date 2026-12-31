import Link from 'next/link';
import { agentSchema, parseApiList } from '@/shared/schemas/apiSchemas';
import { Image } from '@/libs/image';
import { TitleAndSubtitle } from '@/molecules/TitleAndSubTitle';
import { PageContainer } from '@/atoms/PageContainer';
import { api } from '@/libs/api';

export const revalidate = 20;

// Nenhum mapa é gerado no build: o build (CI, Docker) não pode depender da API no ar.
// Cada mapa é renderizado no primeiro acesso e revalidado a cada `revalidate` segundos.
export function generateStaticParams() {
  return [];
}

export default async function ChoiceAgentAfterMap({ params }: { params: Promise<{ map: string }> }) {
  const { map } = await params;
  const agentsByMap = parseApiList(agentSchema, (await api.get<unknown>(`/agents/${map}/posts`)).data);

  return (
    <PageContainer>
      <TitleAndSubtitle key="" subtitle="" title="Agora escolhe um agente" />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
        {agentsByMap.map((agents) => (
          <Link
            type="button"
            key={agents.id}
            href={`/posts?agents=${agents.id}&maps=${map}`}
            className="hover:scale-105 transition-transform duration-150">
            <Image
              src={agents.imageUrl}
              alt={agents.name}
              draggable={false}
              aria-hidden="true"
              className="w-full object-cover rounded-lg overflow-hidden aspect-198/330 select-none"
              width={198}
              height={330}
            />
            <span className="text-white text-base p-1 text-center select-none block">{agents.name}</span>
          </Link>
        ))}
      </div>
    </PageContainer>
  );
}
