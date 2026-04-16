'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

function getCurrentSession() {
  if (typeof window === 'undefined') return null;
  const token = window.localStorage.getItem('rpToken');
  const user = window.localStorage.getItem('rpUser');
  if (token && user) {
    return { token, user: JSON.parse(user) };
  }
  return null;
}

function clearSession() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem('rpToken');
  window.localStorage.removeItem('rpUser');
}

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState(null);

  useEffect(() => {
    const currentSession = getCurrentSession();
    if (!currentSession) {
      router.replace('/login');
      return;
    }
    setSession(currentSession);
  }, [router]);

  if (!session) {
    return (
      <main>
        <div className="container">
          <section className="section">
            <p>Carregando...</p>
          </section>
        </div>
      </main>
    );
  }

  const handleLogout = () => {
    clearSession();
    router.push('/login');
  };

  return (
    <main className="dashboard-page">
      <div className="container">
        <section className="section">
          <div className="section-header">
            <span>Minha Conta</span>
            <h2>Bem-vindo à área de cliente</h2>
          </div>

          <p>Olá, {session.user.name || session.user.email}. Aqui você pode acessar suas compras, atualizações e materiais exclusivos.</p>

          <div style={{ backgroundColor: 'rgba(141, 226, 255, 0.1)', border: '1px solid rgba(141, 226, 255, 0.3)', borderRadius: '12px', padding: '1.5rem', marginTop: '1.5rem', marginBottom: '1.5rem' }}>
            <p style={{ margin: 0, marginBottom: '0.5rem' }}><strong>Suas compras:</strong></p>
            <p style={{ margin: 0, color: 'var(--muted)' }}>Conteúdo exclusivo será listado aqui após a compra.</p>
          </div>

          <div className="dashboard-actions">
            <button className="btn btn-primary" onClick={handleLogout}>
              Sair
            </button>
            <Link href="/" className="btn btn-secondary">
              Voltar para o início
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
