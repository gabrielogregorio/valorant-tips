'use client';
import { useRouter } from 'next/navigation';
import { PrivateHeader } from './index';
import { RouteScreensEnum } from '@/shared/@types/routeScreenEnum';
import { useQueryClient } from '@tanstack/react-query';
import { ClientCookies } from '@/libs/clientCookies';
import { authCookieName } from '@/shared/constants/cookies';

type Props = { user: { name: string; avatarUrl?: string } };

export const PrivateHeaderClient = ({ user }: Props) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  // O token é um JWT sem sessão no servidor: sair é apagar o cookie e o cache local.
  const handleLogout = () => {
    ClientCookies.deleteCookie(authCookieName, { path: '/' });
    queryClient.clear();
    router.replace(RouteScreensEnum.login);
    router.refresh();
  };

  return (
    <PrivateHeader user={user} onEditProfile={() => router.push(RouteScreensEnum.profile)} onLogout={handleLogout} />
  );
};
