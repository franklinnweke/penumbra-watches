import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getJournalPostBySlug, getJournalPosts } from '@/services/productService';

interface JournalPageProps {
  params: Promise<{ slug: string }>;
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
        <img src={post.imageUrl} alt={post.title} className="w-full h-auto object-cover aspect-video" />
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
