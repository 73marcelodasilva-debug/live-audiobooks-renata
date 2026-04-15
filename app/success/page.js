import Link from 'next/link';

export default function SuccessPage() {
  return (
    <main className="success-page">
      <div className="container">
        <section className="section">
          <div className="section-header">
            <span>Compra realizada</span>
            <h2>Obrigado pela sua compra!</h2>
          </div>
          <p>
            Seu pagamento foi processado com sucesso. Agora você tem acesso ao conteúdo comercial de audiobooks da Renata Pialarissi.
          </p>
          <p>
            Em breve você receberá um e-mail com os detalhes e o link para acessar os vídeos exclusivos.
          </p>
          <Link href="/" className="btn btn-primary">
            Voltar para a página inicial
          </Link>
        </section>
      </div>
    </main>
  );
}
