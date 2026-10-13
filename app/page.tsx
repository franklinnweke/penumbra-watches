import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import NewsletterForm from '@/components/NewsletterForm';
import FadeIn from '@/components/motion/FadeIn';
import { getFeaturedProducts } from '@/services/productService';

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <div className="space-y-16 sm:space-y-20 md:space-y-64 pb-12 md:pb-24 overflow-hidden">
      {/* Hero Section */}
      <section
        className="min-h-[calc(100svh-10rem)] md:h-[90vh] md:min-h-[520px] flex flex-col items-center justify-center text-center bg-cover bg-center px-4 py-8 md:py-12"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('/image/penumbra-hero-bg.png')`,
        }}
      >
        <FadeIn direction="up" duration={0.8} delay={0.2} className="w-full min-w-0 max-w-3xl md:px-4">
          <p className="tracking-normal text-xs md:text-sm font-display text-primary/70 mb-4 md:mb-6">
            PENUMBRA
          </p>
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl uppercase tracking-normal text-primary">
            Quiet Confidence.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-lunar-white/80 leading-relaxed">
            We make watches for people who would rather be underestimated. 39 mm cases. Matte finishes. One warm dot on the
            seconds hand. Nothing more than necessary. Nothing less than exceptional.
          </p>
          <div className="mt-8">
            <Link
              href="#collection"
              className="group inline-flex min-h-11 items-center text-primary/80 hover:text-primary text-base sm:text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
            >
              Discover the collection
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Philosophy Section */}
      <section className="bg-surface py-12 sm:py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <FadeIn direction="up" duration={0.8}>
            <div className="space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl uppercase tracking-normal text-primary">Our philosophy is simple.</h2>
              <p className="text-lg text-lunar-white/80">
                We believe the best things don’t shout for attention. They earn it. We build watches with restraint and obsession
                over every detail — the ones you’ll notice and the ones you won’t.
              </p>
              <p className="text-lg text-lunar-white/80">
                No hype. No panic marketing. Just beautifully made mechanical watches you’ll wear for decades.
              </p>
              <p className="text-sm text-primary/60 font-mono">— The Penumbra team, Geneva</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Craft Film Section */}
      <section className="container mx-auto px-4 max-w-5xl text-center space-y-8">
        <FadeIn direction="up" duration={0.8}>
          <h2 className="font-display text-2xl md:text-3xl uppercase tracking-normal text-primary/80">Watch the craft</h2>
        </FadeIn>
        <FadeIn direction="none" duration={1} delay={0.2}>
          <div className="relative aspect-video bg-black overflow-hidden rounded-sm">
            <Image
              src="/image/penumbra-craft-film.gif"
              alt="Penumbra craft film"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              unoptimized
            />
          </div>
        </FadeIn>
      </section>

      {/* Collection Section */}
      <section id="collection" className="container mx-auto px-4 space-y-16">
        <div className="text-center max-w-3xl mx-auto">
          <FadeIn direction="up" duration={0.6}>
            <h2 className="font-display text-2xl md:text-3xl uppercase tracking-normal text-primary">Series 01 — Core Collection</h2>
            <p className="mt-4 text-lg text-lunar-white/80">
              Three watches. Three expressions of the same idea: time, beautifully restrained in dark tones.
            </p>
          </FadeIn>
        </div>
        <div className="grid gap-8 md:gap-12 md:grid-cols-3">
          {featured.map((product, idx) => (
            <FadeIn key={product.id} direction="up" duration={0.6} delay={idx * 0.15}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="container mx-auto px-4 max-w-xl text-center pb-4 md:pb-20">
        <FadeIn direction="up" duration={0.8}>
          <h2 className="text-2xl font-display uppercase tracking-normal text-primary/80">Stay in the loop.</h2>
          <p className="mt-4 text-lunar-white/70">
            New releases, service notes, and the occasional thought on craft. We write infrequently and only when we have
            something worth saying.
          </p>
          <NewsletterForm />
        </FadeIn>
      </section>
    </div>
  );
}
