# Clarese — Landing Page Design (Phase 1)

Date: 2026-08-04

## Scope (validated)
Phase 1 = cinematic landing page only. Auth, Memory Galaxy, journal, time capsule,
quests, wrapped, AI assistant, planner, "Open When…" are later phases. Supabase is
deferred until the user creates a project.

## Design language (from Clarese.md)
- Background: pure black `#050505`
- Primary text: white `#FFFFFF`
- Accent gradient: emerald → lime `#00C853` → `#7CFF6B`
- Glassmorphism cards, subtle glow, Inter + Playfair Display
- Motto: "Every memory becomes another star in our universe."

## Landing composition
1. **Starfield** — full-screen animated Canvas starfield (twinkle + slow drift),
   subtle emerald tint on a fraction of stars.
2. **Hero** — "Clarese" wordmark (Playfair Display), welcome line, motto.
3. **Relationship timer** — live count-up (years/days/hours/min/sec) from an
   anniversary date (env `NEXT_PUBLIC_ANNIVERSARY`, ISO; sane fallback).
4. **CTA** — "Enter Our Universe" glass button with emerald→lime gradient glow,
   scrolls/smooth-transitions (candidate: route to `/universe` in a later phase).
5. Glass-metric strip — small upcoming module teasers (journal, galaxy, capsule)
   as inert glass cards.

## Stack
- Next.js 16 (App Router) + TypeScript + Tailwind v4 + framer-motion
- Fonts: Inter (UI) + Playfair Display (display) via next/font/google
- Deploy: Vercel (git-connected to private GitHub repo Maison-V/clarese)

## Files
- `app/layout.tsx` — fonts, metadata, theme
- `app/page.tsx` — landing composition
- `components/Starfield.tsx` — canvas starfield
- `components/RelationshipTimer.tsx` — live count-up
- `components/GlassCard.tsx` — reusable glass panel + module teasers
- `lib/relationship.ts` — anniv date config + helpers
- `app/globals.css` — Tailwind v4 theme tokens + glass/glow utilities
