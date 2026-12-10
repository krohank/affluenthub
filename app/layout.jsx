import './globals.css';
import { SITE_URL, SHARE_DESC, SHARE_IMAGE, shareFor } from '../lib/routes';

export const metadata = {
  title: 'Affluent Hub — Digital Marketing Agency for India and the Gulf',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  description: 'Affluent Hub is an AI-powered digital marketing agency in Mumbai serving India and the Gulf: performance marketing, SEO, creative, social media, lead generation, real estate marketing, analytics, AI automation and websites.',
  metadataBase: new URL(SITE_URL),
  /* the card people see when the link is shared on WhatsApp, LinkedIn, Facebook or X */
  openGraph: shareFor('Affluent Hub — AI Marketing Agency for India and the Gulf', '/'),
  twitter: {
    card: 'summary_large_image',
    title: 'Affluent Hub — AI Marketing Agency for India and the Gulf',
    description: SHARE_DESC,
    images: [SHARE_IMAGE.url],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#050806',
};

/* Runs before first paint: on a fresh visit to the home page the intro film plays first, so the lion hero is held back
   (html.mono-pre) until the page has hydrated and decided. Site.jsx removes the class; the timer is only a safety net. */
var MONO_PRE = "(function(){try{var d=document.documentElement,p=location.pathname,q=location.search;" +
  "if((p==='/'||p==='/index.html')&&!location.hash&&q.indexOf('intro=0')<0&&!window.__ahMonoDone&&" +
  "!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)&&(q.indexOf('intro=1')>=0||(window.pageYOffset||0)<60)){" +
  "d.classList.add('mono-pre');setTimeout(function(){d.classList.remove('mono-pre')},8000)}}catch(e){}})()";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MONO_PRE }} />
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
