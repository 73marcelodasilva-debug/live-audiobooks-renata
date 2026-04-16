'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function getCurrentSession() {
  if (typeof window === 'undefined') return null;
  const token = window.localStorage.getItem('rpToken');
  const user = window.localStorage.getItem('rpUser');
  if (token && user) {
    return { token, user: JSON.parse(user) };
  }
  return null;
}

function setSession(token, user) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('rpToken', token);
  window.localStorage.setItem('rpUser', JSON.stringify(user));
}

function clearSession() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem('rpToken');
  window.localStorage.removeItem('rpUser');
}

function LoginContent() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const session = getCurrentSession();
    if (session) {
      router.replace('/dashboard');
      return;
    }

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('registered') === 'true') {
        setMessage('Cadastro realizado com sucesso. Faça login agora.');
      }
    }
  }, [router]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      setMessage('Preencha o e-mail e a senha para continuar.');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setSession(data.token, data.user);
        router.push('/dashboard');
      } else {
        setMessage(data.error || 'Erro ao fazer login.');
      }
    } catch (error) {
      setMessage('Erro de conexão. Tente novamente.');
    } finally {
      setIsLoading(false);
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
            required
          />
        </label>

        <label>
          <span>Senha</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="********"
            required
          />
        </label>

        <button className="btn btn-primary" type="submit" disabled={isLoading}>
          {isLoading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      {message && <p className="form-message">{message}</p>}

      <p style={{ color: 'var(--muted)', marginTop: '1rem' }}>
        Ainda não tem conta? <Link href="/cadastro">Cadastre-se aqui</Link>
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

          <LoginContent />

          <Link href="/" className="btn btn-secondary">
            Voltar para o início
          </Link>
        </section>
      </div>
    </main>
  );
}
