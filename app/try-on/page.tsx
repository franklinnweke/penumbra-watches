import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductById, getProducts } from '@/services/productService';
import TryOnCanvas from '@/components/TryOnCanvas';
import Link from 'next/link';
import Image from 'next/image';

interface TryOnPageProps {
    searchParams: Promise<{ watch?: string }>;
}

export async function generateMetadata({ searchParams }: TryOnPageProps): Promise<Metadata> {
    const { watch: watchId } = await searchParams;
    if (!watchId) return { title: 'Virtual Try-On — Penumbra Watches' };
    
    const product = await getProductById(watchId);
    if (!product) return { title: 'Virtual Try-On — Penumbra Watches' };

    return {
        title: `Virtual Try-On: ${product.name} — Penumbra Watches`,
        description: `See how the ${product.name} looks on your wrist in real time using our AI-powered virtual try-on tool.`,
    };
}


export default async function TryOnPage({ searchParams }: TryOnPageProps) {
    const { watch: watchId } = await searchParams;
    const products = await getProducts();

    const product = watchId ? await getProductById(watchId) : null;

    if (watchId && !product) {
        notFound();
    }

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-24 max-w-4xl space-y-12 min-h-[70vh] flex flex-col justify-center">
                <div className="text-center space-y-4 max-w-2xl mx-auto mb-6">
                    <h1 className="font-display text-4xl uppercase tracking-[0.3em] text-primary">Virtual Try-On</h1>
                    <p className="text-primary/70 text-sm">
                        Experience the Series 01 Core Collection on your own wrist. Select a model below to begin.
                    </p>
                </div>
                <div className="grid gap-8 sm:grid-cols-3">
                    {products.map((p) => (
                        <div key={p.id} className="bg-surface/50 border border-primary/10 rounded-sm p-6 flex flex-col items-center justify-between text-center space-y-6 hover:border-accent/40 transition-all duration-300 group">
                            <div className="relative w-48 h-48">
                                <Image
                                    src={p.imageUrls[0]}
                                    alt={p.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    sizes="192px"
                                />
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-display text-lg uppercase tracking-[0.1em] text-primary">{p.name}</h3>
                                <p className="font-mono text-xs text-primary/50">{p.referenceCode}</p>
                            </div>
                            <Link
                                href={`/try-on?watch=${p.id}`}
                                className="w-full py-2.5 bg-transparent border border-primary/30 text-primary text-xs uppercase tracking-[0.2em] font-body hover:border-accent hover:text-accent hover:bg-accent/5 transition-all text-center block"
                            >
                                Select Model
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        );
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
