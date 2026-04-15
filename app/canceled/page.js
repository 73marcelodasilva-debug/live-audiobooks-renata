import Link from 'next/link';

export default function CanceledPage() {
  return (
    <main className="canceled-page">
      <div className="container">
        <section className="section">
          <div className="section-header">
            <span>Pagamento cancelado</span>
            <h2>Sua compra não foi concluída</h2>
          </div>
          <p>
            O processo de checkout foi cancelado. Você pode tentar novamente ou entrar em contato para obter ajuda.
          </p>
          <Link href="/" className="btn btn-primary">
            Voltar para a página inicial
          </Link>
        </section>
      </div>
    </main>
  );
}
