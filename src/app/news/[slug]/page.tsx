import type { Metadata } from 'next';
import NewsDetailPage from '@/features/news/components/NewsDetailPage';
import JsonLd from '@/components/common/JsonLd';
import { NEWS } from '@/features/news/data/news';
import { createMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/config';

interface NewsPageProps {
  params: Promise<{ slug: string }>;
}

// Unknown slugs return a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return NEWS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: NewsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = NEWS.find((n) => n.slug === slug);
  if (!post) return { title: 'Page not found' };
  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/news/${post.slug}`,
    type: 'article',
    publishedTime: post.date,
  });
}

export default async function Page({ params }: NewsPageProps) {
  const { slug } = await params;
  const post = NEWS.find((n) => n.slug === slug);
  return (
    <>
      {post && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            mainEntityOfPage: `${SITE_URL}/news/${post.slug}`,
            publisher: { '@type': 'Organization', name: 'WOW POTATO', url: SITE_URL },
          }}
        />
      )}
      <NewsDetailPage slug={slug} />
    </>
  );
}
