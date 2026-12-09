import './globals.css';

export const metadata = {
  title: 'Affluent Hub — Digital Marketing Agency for India and the Gulf',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  description: 'Affluent Hub is an AI-powered digital marketing agency in Mumbai serving India and the Gulf: performance marketing, SEO, creative, social media, lead generation, e-commerce growth, analytics, AI automation and websites.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#050806',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600&text=%E2%82%B9&display=swap" />
      </head>
      <body>
        <div id="app">{children}</div>
      </body>
    </html>
  );
}
