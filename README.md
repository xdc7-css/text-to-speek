# VoiceForge

Premium AI voice cloning + text-to-speech SaaS scaffold built with Next.js App Router, TypeScript, Tailwind, ShadCN-ready component architecture, and Supabase-friendly backend layers.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure env:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   ```
3. Run development server:
   ```bash
   npm run dev
   ```

## Architecture

- `app/` route groups for marketing, auth, and app product surfaces.
- `components/` reusable blocks split by feature domain.
- `lib/providers/voice-provider.ts` defines provider abstraction for create voice + generate speech.
- `app/api/*` demonstrates production-like integration edges.
- `supabase/schema.sql` contains initial schema and RLS setup baseline.
