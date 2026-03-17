import { GoogleGenAI } from '@google/genai';

let _ai: GoogleGenAI | null = null;

function getAI(): GoogleGenAI {
  if (!_ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not set.');
    }
    _ai = new GoogleGenAI({ apiKey });
  }
  return _ai;
}

function buildPolishPrompt(watchName: string): string {
  return `You are a professional product photographer's retouching assistant.

The provided image shows a ${watchName} luxury watch composited onto a person's wrist. The watch placement, size, and angle are already correct — do not move, resize, or reposition the watch.

Your task is ONLY to improve visual realism:
1. Add natural shadows beneath the watch case and along the strap edges, matching the lighting direction visible in the original photo.
2. Subtly blend the hard edges of the watch into the wrist so it looks physically worn, not digitally pasted.
3. Where the strap meets the skin, add slight skin compression and strap curvature cues.

STRICT RULES — you must follow these without exception:
- Do NOT alter the watch face, hands, dial, logo, or any watch details.
- Do NOT change the person's skin tone, hand shape, or anatomy.
- Do NOT modify the background.
- Do NOT add any text, watermarks, or new elements.
- The output image must be the same dimensions and framing as the input.

Return only the polished image.`;
}

export async function polishTryOnImage(
  imageBase64: string,
  watchName: string
): Promise<{ polishedImageBase64: string; mimeType: string }> {
  const prompt = buildPolishPrompt(watchName);

  try {
    const response = await getAI().models.generateContent({
      model: 'gemini-3.1-flash-image-preview',
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: 'image/png',
                data: imageBase64,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['IMAGE'],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) {
      throw new Error('No response from Gemini.');
    }

    for (const part of parts) {
      if (part.inlineData) {
        return {
          polishedImageBase64: part.inlineData.data || '',
          mimeType: part.inlineData.mimeType || 'image/png',
        };
      }
    }

    throw new Error('No image returned from Gemini. Ensure "gemini-3.1-flash-image-preview" is enabled in your AI Studio account.');
  } catch (error: any) {
    if (error.status === 429 || error.message?.includes('quota')) {
      throw new Error('AI Polish is currently at capacity or billing hasn’t propagated yet. Please retry in a few moments.');
    }
    if (error.status === 404) {
      throw new Error('Model "gemini-3.1-flash-image-preview" not found. Please verify availability in your region at AI Studio.');
    }
    throw error;
  }
}
