# Penumbra

A polished demo storefront for a fictional luxury watch brand, built to showcase frontend engineering, component structure, and product storytelling.

This project is intentionally a **demo**: no real payments and no persistent customer backend yet. Architecture is geared entirely towards frontend styling, responsive design, and component reusability.

## What It Is Today

Penumbra is a Next.js App Router application with:
- Product catalog and product detail pages
- Client-side cart with persisted state (Zustand)
- Checkout form that generates mock orders
- Journal and craft/editorial pages
- Reusable UI components and typed domain models

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Zustand

## Project Structure

```text
app/
  page.tsx                  # Home
  watches/page.tsx          # Product list
  watches/[id]/page.tsx     # Product detail
  cart/page.tsx             # Cart
  checkout/page.tsx         # Checkout form + mock order creation
  thank-you/page.tsx        # Confirmation page
  craft/page.tsx            # Brand/craft page
  journal/page.tsx          # Journal listing
  journal/[slug]/page.tsx   # Journal article page

components/
  ProductCard.tsx
  ProductDetailContent.tsx
  QuantitySelector.tsx
  layout/Navbar.tsx
  layout/Footer.tsx
  ui/Button.tsx
  ui/Input.tsx
  ui/Spinner.tsx

services/productService.ts    # Mock data and order creation service
store/cartStore.ts           # Client cart state (persisted)
types/index.ts               # Shared TypeScript domain types
```

## Security

What is intentionally still mocked:
- Payment processing
- Backend persistence
- Cart and order integrity are still client-side in this demo (not server-authoritative)

## Local Development

### Prerequisites

- Node.js 20.9+
- npm

### Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Other Scripts

```bash
npm run lint
npm run build
npm start
```

## Current Limitations

- No real backend database
- No payment provider integration
- Cart and checkout state are demo-only

## Target Feature Roadmap: Wrist Try-On

The long-term goal is to let users select a watch, upload/take a hand photo, and preview that watch on their wrist realistically. 

For the full technical outline covering the proposed Vision/Rendering pipeline, required architectural changes, and phased delivery plan, see the detailed [Try-On Roadmap Document (docs/TRY_ON_ROADMAP.md)](./docs/TRY_ON_ROADMAP.md).

If you are reviewing this repository as a portfolio project: this code intentionally demonstrates clean frontend patterns and clean architecture for a demo, with a clear path toward a production-grade AI try-on system.

