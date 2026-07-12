import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Craft — Penumbra Watches',
  description: 'Obsessive finishing, human touch, and movement revealed. Learn how Penumbra watches are made in our Geneva atelier.',
};

export default function CraftPage() {
  return (
    <div className="bg-surface">
      <div className="container mx-auto px-4">
        <header className="text-center py-32 space-y-4">
          <p className="tracking-[0.8em] text-sm text-primary/60 uppercase">Penumbra</p>
          <h1 className="font-display text-5xl uppercase tracking-[0.3em] text-primary">The Craft</h1>
          <p className="text-lg text-lunar-white/80 max-w-3xl mx-auto">
            We build watches the way we believe they should be built: with restraint, obsession, and the quiet certainty that less
            really is more — provided the less is perfect.
          </p>
        </header>

        <section className="space-y-24 pb-32">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <h2 className="font-display text-3xl text-primary">Obsessive finishing</h2>
              <p className="text-lunar-white/70">
                Every surface, every edge, every component you see — and the many you don’t — is finished by hand in our Geneva
                atelier. The difference between a product and a possession.
              </p>
            </div>
            <div className="relative w-full aspect-[4/3]">
              <Image src="/image/penumbra-craft-packaging.png" alt="Penumbra packaging detail" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="relative w-full aspect-[4/3]">
              <Image src="/image/penumbra-craft-wrist.png" alt="Wrist shot" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="space-y-4 text-right md:text-left">
              <h2 className="font-display text-3xl text-primary">A human touch</h2>
              <p className="text-lunar-white/70">
                The Ember dot on the seconds hand is applied by a single, steady hand. A tiny imperfection that proves it’s real. A nod
                to the humanity in the machine.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <h2 className="font-display text-3xl text-primary">Movement, revealed</h2>
              <p className="text-lunar-white/70">
                We finish every rotor, bevel, and bridge because the inside deserves the same quiet confidence as the dial.
                Nothing leaves the atelier until the back is as beautiful as the front.
              </p>
            </div>
            <div className="relative w-full aspect-[4/3]">
              <Image src="/image/penumbra-craft-movement.png" alt="Movement macro" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
