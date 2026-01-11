import { NextResponse } from 'next/server';

export const config = {
  // El matcher define en qué rutas se activa la seguridad
  matcher: '/admin/:path*',
};

export function middleware(req) {
  // Intentamos leer la cabecera de autenticación básica
  const basicAuth = req.headers.get('authorization');

  if (basicAuth) {
    const authValue = basicAuth.split(' ')[1];
    // Decodificamos usuario:contraseña
    const [user, pwd] = atob(authValue).split(':');

    // --- CREDENCIALES ---
    // Usuario: victoria
    // Contraseña: dulce
    if (user === 'victoria' && pwd === 'dulce') {
      return NextResponse.next();
    }
  }

  // Si no hay credenciales o son incorrectas, devolvemos error 401
  return new NextResponse('Acceso Restringido: Solo Personal Autorizado', {
    status: 401,
    headers: {
      // Esto hace que el navegador muestre la ventanita de login
      'WWW-Authenticate': 'Basic realm="Secure Area"',
    },
  });
}