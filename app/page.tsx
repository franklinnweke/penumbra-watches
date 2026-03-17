import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import NewsletterForm from '@/components/NewsletterForm';
import { getFeaturedProducts } from '@/services/productService';

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <div className="space-y-48 md:space-y-64 pb-24">
      <section
        className="h-[90vh] min-h-[520px] flex flex-col items-center justify-center text-center bg-cover bg-center px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('/image/penumbra-hero-bg.png')`,
        }}
      >
        <div className="max-w-3xl px-4">
          <p className="tracking-[0.4em] md:tracking-[0.8em] text-xs md:text-sm font-display text-primary/70 mb-6">
            PENUMBRA
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-[0.15em] md:tracking-[0.3em] text-primary">
            Quiet Confidence.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-lunar-white/80 leading-relaxed">
            We make watches for people who would rather be underestimated. 39 mm cases. Matte finishes. One warm dot on the
            seconds hand. Nothing more than necessary. Nothing less than exceptional.
          </p>
          <div className="mt-8">
            <Link
              href="#collection"
              className="group inline-flex items-center text-primary/80 hover:text-primary text-base sm:text-lg"
            >
              Discover the collection
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-6">
          <h2 className="font-display text-4xl uppercase tracking-[0.3em] text-primary">Our philosophy is simple.</h2>
          <p className="text-lg text-lunar-white/80">
            We believe the best things don’t shout for attention. They earn it. We build watches with restraint and obsession
            over every detail — the ones you’ll notice and the ones you won’t.
          </p>
          <p className="text-lg text-lunar-white/80">
            No hype. No panic marketing. Just beautifully made mechanical watches you’ll wear for decades.
          </p>
          <p className="text-sm text-primary/60 font-mono">— The Penumbra team, Geneva</p>
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-5xl text-center space-y-8">
        <h2 className="font-display text-3xl uppercase tracking-[0.3em] text-primary/80">Watch the craft</h2>
        <div className="relative aspect-video bg-black overflow-hidden">
          <Image
            src="/image/penumbra-craft-film.gif"
            alt="Penumbra craft film"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
            unoptimized
          />
        </div>
      </section>

      <section id="collection" className="container mx-auto px-4 space-y-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl uppercase tracking-[0.3em] text-primary">Series 01 — Core Collection</h2>
          <p className="mt-4 text-lg text-lunar-white/80">
            Three watches. Three expressions of the same idea: time, beautifully restrained in dark tones.
          </p>
        </div>
        <div className="grid gap-8 md:gap-12 md:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 max-w-xl text-center pb-20">
        <h2 className="text-2xl font-display uppercase tracking-[0.25em] text-primary/80">Stay in the loop.</h2>
        <p className="mt-4 text-lunar-white/70">
          New releases, service notes, and the occasional thought on craft. We write infrequently and only when we have
          something worth saying.
        </p>
        <NewsletterForm />
      </section>
    </div>
  );
}
