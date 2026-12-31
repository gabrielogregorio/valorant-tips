import { ReactNode } from 'react';
import { PublicHeader } from '@/organisms/PublicHeader';
import { Footer } from '@/organisms/Footer';

const PublicLayout = ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return (
    <>
      <PublicHeader />

      <main className="pt-28 md:pt-32 flex-1 flex flex-col">{children}</main>

      <Footer />
    </>
  );
};

export default PublicLayout;
