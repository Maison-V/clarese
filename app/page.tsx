"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Starfield from "@/components/Starfield";
import RelationshipTimer from "@/components/RelationshipTimer";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

export default function Page() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20">
      <Starfield />
      <div className="aura pointer-events-none fixed inset-0" aria-hidden />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        <motion.div {...fadeUp} transition={{ duration: 0.9, delay: 0.15 }}>
          <span className="glass rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-white/55">
            A universe of us
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-display mt-8 text-6xl font-medium tracking-tight text-white drop-shadow-[0_0_40px_rgba(124,255,107,0.18)] sm:text-8xl"
        >
          Clarese
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-5 max-w-md text-base leading-relaxed text-white/70 sm:text-lg"
        >
          Every memory becomes another star in our universe.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-10"
        >
          <RelationshipTimer />
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.9, delay: 1 }}
          className="mt-12"
        >
          <Link
            href="/universe"
            prefetch={false}
            className="inline-block bg-accent glow-emerald-strong text-void rounded-full px-8 py-4 font-sans text-sm font-semibold uppercase tracking-[0.16em] transition-transform duration-300 hover:scale-[1.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Enter Our Universe
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="breathe pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/30"
        aria-hidden
      >
        <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M1 1l10 10L21 1" />
        </svg>
      </motion.div>
    </main>
  );
}