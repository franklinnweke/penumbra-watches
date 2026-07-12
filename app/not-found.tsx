import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found — Penumbra Watches',
  description: 'The requested page was not found.',
};

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 space-y-8">
            <div className="space-y-4">
                <h2 className="font-display text-6xl uppercase tracking-[0.2em] text-primary">404</h2>
                <h3 className="font-display text-2xl uppercase tracking-[0.1em] text-primary/80">Page Not Found</h3>
                <p className="text-lunar-white/80 max-w-md mx-auto">
                    The page you are looking for does not exist or has been moved.
                </p>
            </div>
            <Link
                href="/"
                className="group inline-flex items-center text-primary/80 hover:text-primary transition-colors mt-4"
            >
                <span className="flex items-center tracking-widest uppercase text-sm">
                    <span className="mr-2 transition-transform duration-300 group-hover:-translate-x-1">&larr;</span>
                    Return to Collection
                </span>
            </Link>
        </div>
    );
}
