import './globals.css';
import { Providers } from './providers';

export const metadata = {
  title: 'Renata Pialarissi Live Audiobooks',
  description: 'App comercial para vender vídeos de audiobooks gravados no YouTube.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
