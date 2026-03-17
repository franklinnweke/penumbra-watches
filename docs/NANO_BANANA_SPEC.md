# Nano Banana Integration Spec — Wrist Try-On Polish Pass

This document defines exactly what the Gemini image editing API ("Nano Banana") is responsible for in the Try-On pipeline, the inputs it receives, the prompt structure, and the quality guardrails.

---

## Role in the Pipeline

Nano Banana is the **final step** in the Try-On flow. It receives a **pre-composited image** (watch already placed on wrist via Canvas overlay) and polishes it for realism. It does **not** place the watch — that is handled deterministically by MediaPipe landmarks + Canvas.

```
User Photo → MediaPipe Landmarks → Canvas Overlay → Composited Image → Nano Banana → Final Output
```

---

## What Nano Banana Must Do

1. **Match lighting/shadows** — Analyze the ambient light direction in the wrist photo and add subtle shadows under the watch case and strap edges to match.
2. **Soften hard edges** — The Canvas overlay will produce crisp, pixel-perfect watch edges. Nano Banana should subtly blend these edges into the skin/wrist tones so the watch looks physically present, not pasted on.
3. **Preserve strap integration** — Where the strap meets the wrist, add slight skin occlusion and fabric/leather compression cues so it looks like the strap is wrapping around, not floating above.

## What Nano Banana Must NOT Do

1. **Do not move, resize, or reposition the watch.** The placement is already correct.
2. **Do not alter the watch face, hands, dial, or any branding.** The watch identity must remain pixel-accurate.
3. **Do not modify the user's hand, skin tone, or anatomy.**
4. **Do not change the background or crop the image.**
5. **Do not add text, watermarks, or decorative elements.**

---

## Model Selection

| Model | Use Case | Resolution | Latency |
|---|---|---|---|
| `gemini-3.1-flash-image-preview` | Default polish pass — best cost/quality/speed balance | 1024px | Low |
| `gemini-3-pro-image-preview` | "HD" mode toggle — higher quality, thinking process | Up to 4K | Higher |

**Start with `gemini-3.1-flash-image-preview` for all requests.** Offer `gemini-3-pro-image-preview` behind an optional "HD polish" toggle if latency is acceptable.

---

## API Call Structure (JavaScript / Next.js Route Handler)

```typescript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function polishTryOnImage(compositedImageBase64: string, watchName: string): Promise<string> {
  const prompt = buildPolishPrompt(watchName);

  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    contents: [
      { text: prompt },
      {
        inlineData: {
          mimeType: "image/png",
          data: compositedImageBase64,
        },
      },
    ],
    generationConfig: {
      responseModalities: ["IMAGE"],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return part.inlineData.data; // base64 polished image
    }
  }

  throw new Error("No image returned from Nano Banana.");
}
```

---

## Prompt Template

```typescript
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
```

---

## Failure Handling

| Scenario | Action |
|---|---|
| Nano Banana returns no image | Fall back to the unpolished Canvas composite |
| Nano Banana alters watch identity | Discard result, return unpolished composite, log for prompt tuning |
| API timeout (>10s) | Return unpolished composite with "polish unavailable" badge |
| Rate limit hit | Queue retry with exponential backoff, show unpolished composite immediately |

> The unpolished Canvas composite is always a valid, presentable fallback. Nano Banana is an enhancement, never a hard dependency.

---

## Quality Validation (During Development)

Before shipping, validate the polish pass against these criteria using a test set of 10+ wrist photos per watch:

1. **Watch identity preserved** — Side-by-side comparison shows no dial/hand/logo drift.
2. **Shadow direction consistent** — Shadow angles match the light source in the original photo.
3. **Edge blending natural** — No visible hard cutout lines around the watch.
4. **No anatomy distortion** — Fingers, wrist proportions, and skin texture unchanged.
5. **Latency acceptable** — Flash model < 5s, Pro model < 15s.

---

## Cost Estimate

Based on current Gemini API pricing (subject to change):
- **Flash** (`gemini-3.1-flash-image-preview`): ~$0.02–0.04 per polish call
- **Pro** (`gemini-3-pro-image-preview`): ~$0.05–0.10 per polish call

At 100 try-ons/day: **$2–10/day** depending on model mix.
