'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 space-y-8">
            <div className="space-y-4">
                <h2 className="font-display text-4xl uppercase tracking-[0.2em] text-primary">Something went wrong</h2>
                <p className="text-lunar-white/80 max-w-md mx-auto">
                    An unexpected error occurred. We apologize for the inconvenience.
                </p>
            </div>
            <div className="flex items-center justify-center gap-6">
                <button
                    onClick={() => reset()}
                    className="group inline-flex items-center justify-center border border-primary/30 px-6 py-3 text-sm tracking-widest uppercase hover:bg-primary/5 transition-colors"
                >
                    Try again
                </button>
                <Link
                    href="/"
                    className="group inline-flex items-center justify-center border border-transparent bg-primary text-background px-6 py-3 text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors"
                >
                    Return Home
                </Link>
            </div>
        </div>
    );
}
