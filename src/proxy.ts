import { NextResponse, type NextRequest } from 'next/server';
import { authCookieName } from '@/shared/constants/cookies';

// Lê o "exp" do JWT só para não mandar ao admin quem já está com token vencido.
// A assinatura é validada pela API em cada requisição; aqui é só o porteiro da navegação.
const isTokenExpired = (token: string): boolean => {
  try {
    const payload = token.split('.')[1] ?? '';
    const json = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))) as { exp?: number };

    return typeof json.exp !== 'number' || json.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
};

export function proxy(request: NextRequest) {
  const token = request.cookies.get(authCookieName)?.value;

  if (token && !isTokenExpired(token)) {
    return NextResponse.next();
  }

  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('next', request.nextUrl.pathname);

  const response = NextResponse.redirect(loginUrl);
  response.cookies.delete(authCookieName);

  return response;
}

export const config = {
  matcher: ['/admin/:path*'],
};
