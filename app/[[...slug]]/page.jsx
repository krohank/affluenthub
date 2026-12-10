import Site from '../../components/Site';
import { PAGES, titleFor, shareFor } from '../../lib/routes';

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const parts = slug || [];
  const path = parts.length ? '/' + parts.join('/') + '/' : '/';
  const title = titleFor(parts);
  return { title: title, alternates: { canonical: path }, openGraph: shareFor(title, path) };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const parts = slug || [];
  const path = parts.length ? '/' + parts.join('/') + '/' : '/';
  return <Site path={path} />;
}
