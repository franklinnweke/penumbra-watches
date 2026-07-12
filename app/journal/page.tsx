import Link from 'next/link';
import Image from 'next/image';
import { getJournalPosts } from '@/services/productService';

export const metadata = {
  title: 'Penumbra Journal — Thoughts on craft',
};

export default async function JournalPage() {
  const posts = await getJournalPosts();

  return (
    <div className="container mx-auto px-4 py-24 space-y-16">
      <header className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="font-display text-5xl uppercase tracking-[0.3em] text-primary">The Journal</h1>
        <p className="text-lg text-lunar-white/80">
          New releases, service notes, and the occasional thought on craft. We write infrequently and only when we have something
          worth saying.
        </p>
      </header>

      <div className="max-w-3xl mx-auto space-y-16">
        {posts.map((post) => (
          <article key={post.slug} className="space-y-4">
            <Link href={`/journal/${post.slug}`} className="group">
              <div className="relative w-full aspect-video overflow-hidden rounded-sm bg-surface">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
              <div className="mt-6 space-y-2">
                <h2 className="font-display text-3xl text-primary">{post.title}</h2>
                <p className="text-sm font-mono text-primary/60">
                  {post.date} · by {post.author}
                </p>
                <p className="text-lg text-lunar-white/80">{post.excerpt}</p>
                <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-px bg-accent"></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
