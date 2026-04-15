'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession, signIn } from 'next-auth/react';
import Link from 'next/link';

function LoginContent() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (session) {
      router.replace('/dashboard');
    }

    const error = searchParams.get('error');
    if (error === 'CredentialsSignin') {
      setMessage('E-mail ou senha inválidos.');
    }
  }, [session, router, searchParams]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      setMessage('Preencha o e-mail e a senha para continuar.');
      return;
    }

    setIsLoading(true);

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setIsLoading(false);

    if (result?.ok) {
      router.push('/dashboard');
    } else {
      setMessage(result?.error || 'Erro ao fazer login.');
    }
  };

  return (
    <>
      <form className="login-form" onSubmit={handleSubmit}>
        <label>
          <span>E-mail</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="seu@email.com"
          />
        </label>

        <label>
          <span>Senha</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="********"
          />
        </label>

        <button className="btn btn-primary" type="submit" disabled={isLoading}>
          {isLoading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      {message && <p className="form-message">{message}</p>}

      <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '1.5rem' }}>
        <strong>Demo:</strong> Use demo@renatapialarissi.com / demo123
      </p>
    </>
  );
}

export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="container">
        <section className="section">
          <div className="section-header">
            <span>Login</span>
            <h2>Acesse sua área de cliente</h2>
          </div>

          <p>
            Entre com seu e-mail e senha para acessar o conteúdo comercial e suas compras de audiobooks.
          </p>

          <Suspense fallback={<p>Carregando...</p>}>
            <LoginContent />
          </Suspense>

          <Link href="/" className="btn btn-secondary">
            Voltar para o início
          </Link>
        </section>
      </div>
    </main>
  );
}
