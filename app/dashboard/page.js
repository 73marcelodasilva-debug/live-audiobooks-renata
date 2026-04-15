'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/login');
    }
  }, [status, router]);

  if (status === 'loading') {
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

  const handleLogout = async () => {
    await signOut({ redirect: true, callbackUrl: '/' });
  };

  return (
    <main className="dashboard-page">
      <div className="container">
        <section className="section">
          <div className="section-header">
            <span>Minha Conta</span>
            <h2>Bem-vindo à área de cliente</h2>
          </div>

          <p>Olá, {session?.user?.email}. Aqui você pode acessar suas compras, atualizações e materiais exclusivos.</p>\n\n          <div style={{ backgroundColor: 'rgba(141, 226, 255, 0.1)', border: '1px solid rgba(141, 226, 255, 0.3)', borderRadius: '12px', padding: '1.5rem', marginTop: '1.5rem', marginBottom: '1.5rem' }}>\n            <p style={{ margin: 0, marginBottom: '0.5rem' }}><strong>Suas compras:</strong></p>\n            <p style={{ margin: 0, color: 'var(--muted)' }}>Conteúdo exclusivo será listado aqui após a compra.</p>\n          </div>\n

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
