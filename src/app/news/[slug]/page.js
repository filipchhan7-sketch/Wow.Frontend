import NewsDetail from '@/views/NewsDetail';
import { NEWS } from '@/data/news';

export const dynamicParams = false;

export function generateStaticParams() {
  return NEWS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = NEWS.find((n) => n.slug === slug);
  if (!post) return { title: 'Page not found' };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: { type: 'article', title: post.title, description: post.excerpt },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <NewsDetail slug={slug} />;
}
