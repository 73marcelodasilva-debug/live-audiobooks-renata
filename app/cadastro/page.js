'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name || !email || !password) {
      setMessage('Preencha todos os campos para continuar.');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Cadastro realizado com sucesso! Redirecionando...');
        setTimeout(() => router.push('/login?registered=true'), 2000);
      } else {
        setMessage(data.error || 'Erro ao cadastrar.');
      }
    } catch (error) {
      setMessage('Erro de conexão. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="container">
        <section className="section">
          <div className="section-header">
            <span>Cadastro</span>
            <h2>Crie sua conta</h2>
          </div>

          <p>Cadastre-se para acessar a área de cliente e conteúdos exclusivos.</p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label>
              <span>Nome</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Seu nome"
                required
              />
            </label>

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
              {isLoading ? 'Criando conta...' : 'Criar conta'}
            </button>
          </form>

          {message && <p className="form-message">{message}</p>}

          <Link href="/login" className="btn btn-secondary">
            Já tenho conta
          </Link>
        </section>
      </div>
    </main>
  );
}
