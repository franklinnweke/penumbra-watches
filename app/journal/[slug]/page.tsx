import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getJournalPostBySlug, getJournalPosts } from '@/services/productService';

interface JournalPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: JournalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found — Penumbra Journal',
    };
  }

  return {
    title: `${post.title} — Penumbra Journal`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} — Penumbra Journal`,
      description: post.excerpt,
      images: [
        {
          url: post.imageUrl,
          width: 800,
          height: 450,
          alt: post.title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  const posts = await getJournalPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function JournalArticlePage({ params }: JournalPageProps) {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-24 max-w-3xl space-y-10">
      <Link href="/journal" className="text-primary/70 hover:text-primary text-sm uppercase tracking-[0.3em]">
        Back to journal
      </Link>
      <article className="space-y-6">
        <div className="space-y-2">
          <h1 className="font-display text-5xl uppercase tracking-[0.25em] text-primary">{post.title}</h1>
          <p className="text-sm font-mono text-primary/60">
            {post.date} · {post.author}
          </p>
        </div>
        <div className="relative w-full aspect-video overflow-hidden rounded-sm bg-surface">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>
        <div className="space-y-6 text-lg text-lunar-white/80">
          {post.content.map((paragraph, index) => (
            <p key={`${post.slug}-${index}`}>{paragraph}</p>
          ))}
        </div>
        <div className="pt-6 border-t border-primary/20">
          <Link href="/journal" className="group inline-flex items-center text-primary/80 hover:text-primary">
            Discover more
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
