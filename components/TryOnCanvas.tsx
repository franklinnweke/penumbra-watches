'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import type { Product } from '@/types';

interface Landmark {
    x: number;
    y: number;
    z: number;
}

interface AdjustmentState {
    scale: number;
    rotation: number;
    offsetX: number;
    offsetY: number;
}

interface TryOnCanvasProps {
    product: Product;
}

const DEFAULT_ADJUSTMENTS: AdjustmentState = {
    scale: 1.0,
    rotation: 0,
    offsetX: 0,
    offsetY: 0,
};

const TryOnCanvas: React.FC<TryOnCanvasProps> = ({ product }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [userImage, setUserImage] = useState<HTMLImageElement | null>(null);
    const [watchImage, setWatchImage] = useState<HTMLImageElement | null>(null);
    const [landmarks, setLandmarks] = useState<Landmark[] | null>(null);
    const [adjustments, setAdjustments] = useState<AdjustmentState>(DEFAULT_ADJUSTMENTS);
    const [status, setStatus] = useState<'idle' | 'loading' | 'detecting' | 'ready' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [polishStatus, setPolishStatus] = useState<'idle' | 'polishing' | 'done' | 'error'>('idle');
    const [polishedImageSrc, setPolishedImageSrc] = useState<string | null>(null);
    const [showPolished, setShowPolished] = useState(false);
    const handLandmarkerRef = useRef<any>(null);

    // Load watch overlay image on mount
    useEffect(() => {
        const overlayUrl = product.tryOnOverlayUrl || product.imageUrls[0];
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => setWatchImage(img);
        img.src = overlayUrl;
    }, [product]);

    // Initialize MediaPipe Hand Landmarker
    const initHandLandmarker = useCallback(async () => {
        if (handLandmarkerRef.current) return handLandmarkerRef.current;

        const vision = await import('@mediapipe/tasks-vision');
        const { HandLandmarker, FilesetResolver } = vision;

        const fileset = await FilesetResolver.forVisionTasks(
            'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
        );

        const landmarker = await HandLandmarker.createFromOptions(fileset, {
            baseOptions: {
                modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task',
                delegate: 'GPU',
            },
            runningMode: 'IMAGE',
            numHands: 1,
        });

        handLandmarkerRef.current = landmarker;
        return landmarker;
    }, []);

    // Handle image upload
    const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setStatus('loading');
        setErrorMessage('');
        setLandmarks(null);
        setAdjustments(DEFAULT_ADJUSTMENTS);

        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = async () => {
            setUserImage(img);
            setStatus('detecting');

            try {
                const landmarker = await initHandLandmarker();
                const result = landmarker.detect(img);

                if (result.landmarks && result.landmarks.length > 0) {
                    setLandmarks(result.landmarks[0]);
                    setStatus('ready');
                } else {
                    setStatus('error');
                    setErrorMessage('No hand detected. Please upload a clear photo of your wrist.');
                }
            } catch (err) {
                console.error('Hand detection error:', err);
                setStatus('error');
                setErrorMessage('Detection failed. Please try a different photo.');
            }
        };
        img.onerror = () => {
            setStatus('error');
            setErrorMessage('Failed to load image.');
        };
        img.src = URL.createObjectURL(file);
    }, [initHandLandmarker]);

    // Compute wrist position from landmarks
    const computeWristTransform = useCallback((
        lm: Landmark[],
        imgWidth: number,
        imgHeight: number,
        adj: AdjustmentState
    ) => {
        // Landmark 0: WRIST, Landmark 9: MIDDLE_FINGER_MCP
        const wrist = lm[0];
        const mcp = lm[9];

        const wristX = wrist.x * imgWidth;
        const wristY = wrist.y * imgHeight;
        const mcpX = mcp.x * imgWidth;
        const mcpY = mcp.y * imgHeight;

        // Anchor point: on the wrist, slightly toward the MCP
        const anchorX = wristX + (mcpX - wristX) * 0.15;
        const anchorY = wristY + (mcpY - wristY) * 0.15;

        // Wrist width approximation from landmark distance
        const handLength = Math.sqrt((mcpX - wristX) ** 2 + (mcpY - wristY) ** 2);
        const watchSize = handLength * 0.55;

        // Angle perpendicular to the hand direction
        const angle = Math.atan2(mcpY - wristY, mcpX - wristX);

        return {
            x: anchorX + adj.offsetX,
            y: anchorY + adj.offsetY,
            size: watchSize * adj.scale,
            angle: angle + adj.rotation * (Math.PI / 180),
        };
    }, []);

    // Draw composite image on canvas
    const drawComposite = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas || !userImage) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = userImage.naturalWidth;
        canvas.height = userImage.naturalHeight;

        // Draw user photo
        ctx.drawImage(userImage, 0, 0);

        // Draw watch overlay if landmarks available
        if (landmarks && watchImage) {
            const transform = computeWristTransform(
                landmarks,
                canvas.width,
                canvas.height,
                adjustments
            );

            ctx.save();
            ctx.translate(transform.x, transform.y);
            ctx.rotate(transform.angle - Math.PI / 2);

            const halfSize = transform.size / 2;
            ctx.drawImage(watchImage, -halfSize, -halfSize, transform.size, transform.size);
            ctx.restore();
        }
    }, [userImage, watchImage, landmarks, adjustments, computeWristTransform]);

    // Redraw whenever inputs change
    useEffect(() => {
        drawComposite();
    }, [drawComposite]);

    // Polish with Nano Banana
    const handlePolish = useCallback(async () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        setPolishStatus('polishing');
        setPolishedImageSrc(null);
        setShowPolished(false);

        try {
            const dataUrl = canvas.toDataURL('image/png');
            const base64 = dataUrl.split(',')[1];

            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 30000);

            const res = await fetch('/api/try-on/polish', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    imageBase64: base64,
                    watchName: product.name,
                }),
                signal: controller.signal,
            });

            clearTimeout(timeout);

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.error || 'Polish request failed.');
            }

            const data = await res.json();
            const mime = data.mimeType || 'image/png';
            setPolishedImageSrc(`data:${mime};base64,${data.polishedImageBase64}`);
            setShowPolished(true);
            setPolishStatus('done');
        } catch (err) {
            console.error('Polish error:', err);
            setPolishStatus('error');
        }
    }, [product.name]);

    // Download composite
    const handleDownload = useCallback(() => {
        if (showPolished && polishedImageSrc) {
            const link = document.createElement('a');
            link.download = `penumbra-tryon-${product.id}-polished.png`;
            link.href = polishedImageSrc;
            link.click();
            return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;

        const link = document.createElement('a');
        link.download = `penumbra-tryon-${product.id}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }, [product.id, showPolished, polishedImageSrc]);

    // Reset
    const handleReset = useCallback(() => {
        setUserImage(null);
        setLandmarks(null);
        setAdjustments(DEFAULT_ADJUSTMENTS);
        setStatus('idle');
        setErrorMessage('');
        setPolishStatus('idle');
        setPolishedImageSrc(null);
        setShowPolished(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
    }, []);

    const handleAdjustment = useCallback((key: keyof AdjustmentState, value: number) => {
        setAdjustments(prev => ({ ...prev, [key]: value }));
    }, []);

    return (
        <div className="space-y-8">
            {/* Upload area */}
            {status === 'idle' && (
                <div
                    className="border-2 border-dashed border-primary/30 rounded-sm p-16 text-center cursor-pointer hover:border-accent/50 transition-colors focus:outline-none focus:border-accent/50"
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    aria-label="Upload a wrist photo"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            fileInputRef.current?.click();
                        }
                    }}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                    <div className="space-y-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <p className="font-display text-lg uppercase tracking-[0.2em] text-primary/70">
                            Upload a wrist photo
                        </p>
                        <p className="text-sm text-primary/50">
                            Take a photo of your wrist or upload one from your gallery
                        </p>
                    </div>
                </div>
            )}

            {/* Loading / Detecting states */}
            {(status === 'loading' || status === 'detecting') && (
                <div className="flex flex-col items-center justify-center py-16 space-y-4">
                    <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                    <p className="font-body text-sm uppercase tracking-[0.2em] text-primary/70">
                        {status === 'loading' ? 'Loading image...' : 'Detecting wrist landmarks...'}
                    </p>
                </div>
            )}

            {/* Error state */}
            {status === 'error' && (
                <div className="text-center py-16 space-y-6">
                    <p className="text-accent text-sm">{errorMessage}</p>
                    <button
                        onClick={handleReset}
                        className="font-body text-xs uppercase tracking-[0.25em] text-primary/70 hover:text-primary transition-colors"
                    >
                        Try another photo →
                    </button>
                </div>
            )}

            {/* Canvas + Controls */}
            {status === 'ready' && (
                <div className="space-y-8">
                    {/* Canvas / Polished image */}
                    <div className="relative bg-surface rounded-sm overflow-hidden">
                        <canvas
                            ref={canvasRef}
                            className={`w-full h-auto ${showPolished && polishedImageSrc ? 'hidden' : 'block'}`}
                        />
                        {showPolished && polishedImageSrc && (
                            <img
                                src={polishedImageSrc}
                                alt="AI-polished try-on result"
                                className="w-full h-auto"
                            />
                        )}

                        {/* Before/After toggle badge */}
                        {polishStatus === 'done' && polishedImageSrc && (
                            <button
                                onClick={() => setShowPolished(prev => !prev)}
                                className="absolute top-3 right-3 px-3 py-1.5 bg-background/80 backdrop-blur-sm border border-primary/20 rounded-sm text-xs font-mono text-primary/80 hover:text-primary hover:border-primary/40 transition-all"
                            >
                                {showPolished ? '← Original' : 'Polished →'}
                            </button>
                        )}
                    </div>

                    {/* Adjustment Controls */}
                    <div className="space-y-5 bg-surface/50 p-6 rounded-sm">
                        <h3 className="font-display text-sm uppercase tracking-[0.3em] text-primary/70 mb-4">
                            Fine-tune placement
                        </h3>

                        <div className="space-y-4">
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs text-primary/60 font-mono">
                                    <span>Scale</span>
                                    <span>{adjustments.scale.toFixed(2)}×</span>
                                </div>
                                <input
                                    type="range"
                                    min="0.3"
                                    max="2.5"
                                    step="0.05"
                                    value={adjustments.scale}
                                    onChange={(e) => handleAdjustment('scale', parseFloat(e.target.value))}
                                    className="w-full accent-accent"
                                    aria-label="Watch scale adjustment"
                                />
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between text-xs text-primary/60 font-mono">
                                    <span>Rotation</span>
                                    <span>{adjustments.rotation.toFixed(0)}°</span>
                                </div>
                                <input
                                    type="range"
                                    min="-180"
                                    max="180"
                                    step="1"
                                    value={adjustments.rotation}
                                    onChange={(e) => handleAdjustment('rotation', parseFloat(e.target.value))}
                                    className="w-full accent-accent"
                                    aria-label="Watch rotation adjustment"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-primary/60 font-mono">
                                        <span>X Offset</span>
                                        <span>{adjustments.offsetX.toFixed(0)}px</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="-300"
                                        max="300"
                                        step="1"
                                        value={adjustments.offsetX}
                                        onChange={(e) => handleAdjustment('offsetX', parseFloat(e.target.value))}
                                        className="w-full accent-accent"
                                        aria-label="Horizontal position adjustment"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs text-primary/60 font-mono">
                                        <span>Y Offset</span>
                                        <span>{adjustments.offsetY.toFixed(0)}px</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="-300"
                                        max="300"
                                        step="1"
                                        value={adjustments.offsetY}
                                        onChange={(e) => handleAdjustment('offsetY', parseFloat(e.target.value))}
                                        className="w-full accent-accent"
                                        aria-label="Vertical position adjustment"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Polish status */}
                    {polishStatus === 'polishing' && (
                        <div className="flex items-center justify-center gap-3 py-3">
                            <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                            <p className="font-body text-xs uppercase tracking-[0.2em] text-primary/70">
                                Polishing with AI...
                            </p>
                        </div>
                    )}
                    {polishStatus === 'error' && (
                        <p className="text-center text-xs text-accent">
                            Polish unavailable — showing original composite.
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-center gap-4 flex-wrap">
                        {polishStatus === 'idle' && (
                            <button
                                onClick={handlePolish}
                                className="px-8 py-3 font-body text-sm uppercase tracking-[0.3em] bg-accent text-background border border-accent hover:bg-accent/90 transition-all duration-300"
                            >
                                Polish with AI
                            </button>
                        )}
                        <button
                            onClick={handleDownload}
                            className={`px-8 py-3 font-body text-sm uppercase tracking-[0.3em] transition-all duration-300 ${polishStatus !== 'idle'
                                    ? 'bg-accent text-background border border-accent hover:bg-accent/90'
                                    : 'bg-transparent border border-primary text-primary hover:border-accent hover:text-accent'
                                }`}
                        >
                            Download{showPolished ? ' polished' : ''}
                        </button>
                        <button
                            onClick={handleReset}
                            className="px-8 py-3 font-body text-sm uppercase tracking-[0.3em] bg-transparent border border-primary text-primary hover:border-accent hover:text-accent transition-all duration-300"
                        >
                            New photo
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TryOnCanvas;
