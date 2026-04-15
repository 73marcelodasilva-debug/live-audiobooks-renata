import CheckoutButton from './components/CheckoutButton';

const videos = [
  {
    title: 'Audiobook 1: Histórias de Renata',
    description: 'Leitura ao vivo com emoção e narrativa envolvente.',
    youtubeId: 'dQw4w9WgXcQ',
  },
  {
    title: 'Audiobook 2: Viagem literária',
    description: 'Sessão exclusiva com trechos selecionados.',
    youtubeId: '3GwjfUFyY6M',
  },
  {
    title: 'Audiobook 3: Noite de leituras',
    description: 'Live gravada com atmosfera aconchegante.',
    youtubeId: 'oHg5SJYRHA0',
  },
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">Renata Pialarissi</div>
          <nav>
            <a href="#sobre">Sobre</a>
            <a href="#videos">Vídeos</a>
            <a href="#planos">Planos</a>
            <a href="#contato">Contato</a>
            <a href="/login">Login</a>
          </nav>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="container hero-content">
          <div>
            <p className="eyebrow">Live Audiobooks</p>
            <h1>Ouça as leituras ao vivo de Renata Pialarissi</h1>
            <p className="hero-text">
              Uma coleção comercial de sessões em vídeo já gravadas no YouTube, com acesso exclusivo e curadoria para vender como produto digital.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#planos">Assinar agora</a>
              <a className="btn btn-secondary" href="#videos">Ver vídeos</a>
            </div>
          </div>
          <div className="hero-video-card">
            <img src="https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg" alt="Audiobook ao vivo" />
            <p>Exemplo de live gravada no YouTube pronta para venda.</p>
          </div>
        </div>
      </section>

      <section className="section" id="sobre">
        <div className="container">
          <div className="section-header">
            <span>Sobre o produto</span>
            <h2>Uma experiência comercial de audiobooks ao vivo</h2>
          </div>
          <div className="grid-2">
            <div>
              <p>
                Esta plataforma apresenta vídeos gravados de lives narradas por Renata Pialarissi. Cada item pode ser usado como um produto digital para oferecer acesso exclusivo, playlists temáticas ou pacotes especiais de conteúdo.
              </p>
              <ul>
                <li>Curadoria de lives disponíveis no YouTube</li>
                <li>Apresentação profissional para vendas</li>
                <li>Foco em assinaturas e pacotes únicos</li>
              </ul>
            </div>
            <div>
              <p>
                A ideia é vender não apenas o vídeo, mas a experiência de consumir audiobooks ao vivo com roteiro, emoção e narração de alta qualidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="videos">
        <div className="container">
          <div className="section-header">
            <span>Conteúdo</span>
            <h2>Vídeos disponíveis</h2>
          </div>
          <div className="video-grid">
            {videos.map((video) => (
              <article className="video-card" key={video.youtubeId}>
                <img src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`} alt={video.title} />
                <div className="video-card-body">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noreferrer">
                    Assistir no YouTube
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-highlight" id="planos">
        <div className="container">
          <div className="section-header white">
            <span>Planos</span>
            <h2>Escolha seu acesso comercial</h2>
          </div>
          <div className="plan-grid">
            <article className="plan-card">
              <h3>Assinatura Mensal</h3>
              <p className="price">R$ 49,90 / mês</p>
              <ul>
                <li>Acesso a todos os vídeos</li>
                <li>Playlist atualizada</li>
                <li>Novas lives gravadas</li>
              </ul>
              <CheckoutButton planId="monthly">Comprar</CheckoutButton>
            </article>
            <article className="plan-card">
              <h3>Pacote VIP</h3>
              <p className="price">R$ 129,90</p>
              <ul>
                <li>Pack com 5 vídeos selecionados</li>
                <li>Material de apoio exclusivo</li>
                <li>Link privado da playlist</li>
              </ul>
              <CheckoutButton planId="vip">Comprar</CheckoutButton>
            </article>
          </div>
          <p className="plan-note">
            Este checkout usa Stripe. Configure as chaves e os Price IDs em `.env.local` para ativar o pagamento.
          </p>
        </div>
      </section>

      <section className="section" id="contato">
        <div className="container">
          <div className="section-header">
            <span>Contato</span>
            <h2>Fale com a Renata ou equipe comercial</h2>
          </div>
          <div className="contact-card">
            <p>
              Use este espaço para adicionar o e-mail comercial, WhatsApp ou link de atendimento. Ideal para negociações de pacotes personalizados e pedidos de agenda de lives exclusivas.
            </p>
            <p>
              E-mail: <a href="mailto:contato@renatapialarissi.com">contato@renatapialarissi.com</a><br />
              WhatsApp: <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">(11) 99999-9999</a>
            </p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <p>© 2026 Renata Pialarissi | Audiobooks ao vivo</p>
        </div>
      </footer>
    </main>
  );
}
