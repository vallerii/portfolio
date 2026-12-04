'use client';

import { motion } from 'framer-motion';
import type { Dictionary } from '@/i18n/dictionaries';

type Props = { hero: Dictionary['hero'] };

export default function About({ hero }: Props) {
  return (
    <section
      id="about"
      className="relative z-[5] w-full max-w-[1400px] mx-auto px-[16px] min-h-[100svh] flex flex-col justify-center py-[18vh] scroll-mt-[0px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-[clamp(24px,4vh,48px)] lg:ml-[16%]"
      >
        <p className="font-[family-name:var(--font-jetBrains)] text-[13px] lg:text-[15px] uppercase tracking-[0.3em] text-accent">
          {hero.role}
        </p>
        <p className="text-[24px] md:text-[32px] lg:text-[clamp(32px,2.6vw,44px)] leading-[1.3] font-medium tracking-[-0.01em] text-ink/90 max-w-[34ch]">
          {hero.text}
        </p>
      </motion.div>
    </section>
  );
}
