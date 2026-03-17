# Penumbra: AI-Powered Watch Try-On

Penumbra is a frontend engineering showcase built to explore how modern web technologies and AI can bridge the gap between digital storefronts and physical products. 

At its core, Penumbra is a luxury watch e-commerce UI—but its standout feature is a real-time, AI-driven wrist try-on experience. 

## The Try-On Experience ⌚️✨

Shopping for watches online usually means staring at static images and guessing how the timepiece will look on *your* wrist. Penumbra solves this by letting you try the watch on right from your browser.

**How it works:**
1. **Snap a Picture:** Upload or take a photo of your wrist using your device.
2. **Real-Time Computer Vision:** The app uses MediaPipe's client-side machine learning models to detect your hand landmarks. It calculates the exact scale, rotation, and anatomical anchor point of your wrist to perfectly position the watch overlay.
3. **The AI Polish Pass:** Placing a transparent digital image over a photo usually looks exactly like what it is—a digital sticker. To fix this, Penumbra sends the rough composite to Gemini (via the `@google/genai` SDK). The AI acts as a digital retoucher, adding realistic skin compression, dynamic shadows, and blending the strap into your wrist without altering the intricate details of the watch face.

The result is a highly realistic preview of the watch on your actual hand, powered entirely by a modern Next.js stack.

## Tech Stack & Architecture

This is a **frontend-focused** project. Payments, backend persistence, and complex server logic are intentionally mocked. The architecture is geared entirely towards UI styling, responsive layouts, and orchestrating complex client-side computer vision with serverless AI generation.

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS (emphasizing a dark, premium aesthetic)
- **Computer Vision:** `@mediapipe/tasks-vision` (WASM-based local landmark detection)
- **AI Integration:** `@google/genai` (Serverless API routes for the try-on polish pass)
- **Background Removal:** `@imgly/background-removal-node` (for generating the clean product overlays)
- **State Management:** Zustand (Persisted client-side cart)

## Running Locally

To experience the storefront and the try-on feature yourself:

### Prerequisites
- Node.js 20.9+
- A Google Gemini API Key (required for the AI polish pass)

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure your environment:**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

Visit `http://localhost:3000` to browse the collection and test the Try-On feature.

---
*Note: This is a portfolio project designed to demonstrate clean frontend patterns, luxury UI/UX, and the practical application of generative AI in e-commerce.*
