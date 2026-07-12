import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thank You — Penumbra Watches',
  description: 'Your reservation is confirmed. We will follow up shortly.',
};

interface ThankYouPageProps {
  searchParams: Promise<{ orderId?: string }>;
}

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const { orderId } = await searchParams;

  return (
    <div className="text-center py-32 space-y-6">
      <h1 className="font-display text-6xl uppercase tracking-[0.3em] text-primary">Thank you.</h1>
      <p className="text-xl text-lunar-white/90">Your reservation is confirmed.</p>
      {orderId && (
        <p className="text-primary/70">
          Order #{orderId}
        </p>
      )}
      <p className="text-primary/70">
        We’ll be in touch within 48 hours to confirm details and answer any questions.
      </p>
      <Link href="/watches" className="group inline-flex items-center text-primary">
        Continue browsing
        <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
      </Link>
    </div>
  );
}
