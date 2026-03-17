import { NextRequest, NextResponse } from 'next/server';
import { polishTryOnImage } from '@/lib/polish';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { imageBase64, watchName } = body;

        if (!imageBase64 || !watchName) {
            return NextResponse.json(
                { error: 'Missing imageBase64 or watchName.' },
                { status: 400 }
            );
        }

        const result = await polishTryOnImage(imageBase64, watchName);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Polish API error:', error);
        const message = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
