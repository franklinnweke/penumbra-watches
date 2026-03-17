import { notFound } from 'next/navigation';
import { getProductById } from '@/services/productService';
import TryOnCanvas from '@/components/TryOnCanvas';
import Link from 'next/link';
import Image from 'next/image';

interface TryOnPageProps {
    searchParams: Promise<{ watch?: string }>;
}

export default async function TryOnPage({ searchParams }: TryOnPageProps) {
    const { watch: watchId } = await searchParams;

    if (!watchId) {
        notFound();
    }

    const product = await getProductById(watchId);

    if (!product) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-24 max-w-3xl">
            <div className="space-y-8">
                {/* Header */}
                <div className="text-center space-y-3">
                    <Link
                        href={`/watches/${product.id}`}
                        className="inline-flex items-center text-primary/60 hover:text-primary text-xs uppercase tracking-[0.2em] font-body transition-colors"
                    >
                        <span className="mr-2">←</span>
                        Back to {product.name}
                    </Link>
                    <h1 className="font-display text-4xl uppercase tracking-[0.3em] text-primary">
                        Try it on
                    </h1>
                    <p className="text-primary/70 text-sm">
                        Upload a photo of your wrist to see how the {product.name} looks on you.
                    </p>

                    {/* Watch preview chip */}
                    <div className="inline-flex items-center gap-3 bg-surface px-4 py-2 rounded-sm">
                        <Image
                            src={product.imageUrls[0]}
                            alt={product.name}
                            width={40}
                            height={40}
                            className="object-cover rounded-sm"
                        />
                        <div className="text-left">
                            <p className="font-body text-xs text-primary">{product.name}</p>
                            <p className="font-mono text-xs text-primary/50">{product.referenceCode}</p>
                        </div>
                    </div>
                </div>

                {/* Try-On Canvas */}
                <TryOnCanvas product={product} />

                {/* Tips */}
                <div className="border-t border-primary/10 pt-8">
                    <h3 className="font-display text-xs uppercase tracking-[0.3em] text-primary/50 mb-4">Tips for best results</h3>
                    <ul className="space-y-2 text-sm text-primary/60">
                        <li className="flex items-start gap-2">
                            <span className="text-accent mt-0.5">•</span>
                            Use a well-lit photo with your wrist clearly visible
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-accent mt-0.5">•</span>
                            Extend your hand with fingers spread slightly
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-accent mt-0.5">•</span>
                            Use the sliders to fine-tune size and position
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
