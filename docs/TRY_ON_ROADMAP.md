# Wrist Try-On Roadmap (Streamlined)

Let users select a watch, upload a wrist photo, and see a realistic preview of that watch on their wrist.

---

## Architecture Overview

**Hybrid pipeline** — deterministic placement for correctness, AI polish for realism.

```
User Photo → MediaPipe Landmarks → Canvas Overlay → Nano Banana Polish → Final Output
                (client-side)        (client-side)     (server API call)
```

All placement logic runs in the browser. Only the optional Nano Banana polish pass requires a server-side API call (Next.js Route Handler → Gemini API).

---

## Prerequisites

Before any phase begins:
- [ ] Transparent PNG render assets for each watch (front-facing, high-res)
- [ ] Per-watch metadata: case diameter (mm), lug-to-lug (mm), strap width (mm)
- [ ] Gemini API key provisioned

---

## Phase 1: Client-Side MVP (1–2 weeks)

**Goal:** Working try-on with deterministic watch placement and manual controls.

- Add `/try-on` route accessible from product detail page
- Upload/camera capture input (desktop + mobile)
- Detect hand/wrist landmarks using `@mediapipe/tasks-vision` Hand Landmarker (runs in-browser)
- Compute wrist anchor point + rotation angle from landmark pairs (wrist → MCP joints)
- Overlay transparent watch PNG on Canvas at computed position
- Manual adjustment sliders: scale, rotation, X/Y offset
- Export/download composited image

**Deliverable:** A usable try-on that places watches correctly on any wrist photo, with user-adjustable fit.

---

## Phase 2: Nano Banana Polish Pass (1 week)

**Goal:** AI-powered realism upgrade on top of the deterministic composite.

- Add Next.js Route Handler: `POST /api/try-on/polish`
- Send composited image + structured prompt to Gemini API (see [Nano Banana Spec](./NANO_BANANA_SPEC.md))
- Polish pass adds: matched shadows, edge blending, strap integration cues
- Strict prompt guardrails prevent watch identity or anatomy changes
- Graceful fallback: if polish fails or times out, return the unpolished Canvas composite
- Model toggle: Flash (fast/cheap default) vs Pro (HD option)

**Deliverable:** Try-on results that look like professional product photography, not digital paste-ups.

---

## Phase 3: Portfolio Polish (1 week)

**Goal:** Demo-ready UX and lightweight operational controls.

- Before/after comparison slider (unpolished vs polished)
- Downloadable output (high-res PNG)
- Retry controls if polish pass produces poor results
- File size/type validation on upload (max 10MB, JPEG/PNG only)
- Basic rate limiting on the polish API endpoint
- Lightweight telemetry: time-to-preview, completion rate, retry rate

**Deliverable:** A polished, portfolio-worthy feature demonstrating frontend architecture + practical AI integration.

---

## Engineering Risks

| Risk | Mitigation |
|---|---|
| Inaccurate wrist geometry on low-quality photos | Manual adjustment sliders as override; show guidance for photo quality |
| Nano Banana alters watch identity | Strict prompt constraints; fallback to unpolished composite |
| API latency too high for good UX | Show unpolished composite immediately; polish loads asynchronously |
| Cost creep from high usage | Default to Flash model; Pro behind explicit toggle |

---

## Success Metrics

- **Time-to-first-preview** (Canvas composite, no API call): target < 2s
- **Time-to-polished-preview** (including Nano Banana): target < 7s
- Try-on completion rate
- Download/share rate
- Polish acceptance rate (user keeps polished vs reverts to unpolished)
