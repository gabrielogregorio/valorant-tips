import type { Metadata } from 'next';
import './tailwind.css';
import Providers from '@/libs/providers';
import { NEXT_PUBLIC_APP_VERSION } from '@/shared/envs';

export const metadata: Metadata = {
  title: { default: 'Valorant Tips', template: '%s | Valorant Tips' },
  description: 'Dicas de utilitários do Valorant por mapa e agente.',
  other: {
    version: NEXT_PUBLIC_APP_VERSION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-main-bg antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
