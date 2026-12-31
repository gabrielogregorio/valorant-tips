import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import React from 'react';
import { Footer } from '@/organisms/Footer';
import { PrivateHeaderClient } from '@/organisms/PrivateHeader/PrivateHeaderClient';
import { api } from '@/libs/api';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

type UserLoggedType = { name?: string; username: string; imageUrl?: string };

const getUserLogged = async (): Promise<UserLoggedType | null> => {
  try {
    const { data } = await api.get<UserLoggedType>('/users/me', { cache: 'no-store' });

    return data;
  } catch {
    return null;
  }
};

const AdminLayout = async ({ children }: Readonly<{ children: React.ReactNode }>) => {
  // O proxy.ts já barrou quem não tem cookie; aqui a API confirma que o token é válido.
  const user = await getUserLogged();
  if (!user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen flex flex-col">
      <PrivateHeaderClient
        user={{
          name: user.name || user.username,
          avatarUrl: user.imageUrl || undefined,
        }}
      />
      <main className="flex-1 flex flex-col justify-start">{children}</main>

      <Footer />
    </div>
  );
};

export default AdminLayout;
