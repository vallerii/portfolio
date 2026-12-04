'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { FaArrowRight, FaDownload } from 'react-icons/fa';
import type { Dictionary } from '@/i18n/dictionaries';
import { PERSON } from '@/lib/site';

type Props = { hero: Dictionary['hero'] };

export default function Intro({ hero }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  // One wheel step inside the hero glides to the next block (and back up to the top)
  useEffect(() => {
    let locked = false;
    let unlockTimer: ReturnType<typeof setTimeout> | undefined;

    const onWheel = (e: WheelEvent) => {
      const hero = sectionRef.current;
      const next = hero?.nextElementSibling as HTMLElement | null;
      if (!hero || !next || e.ctrlKey || Math.abs(e.deltaY) < 2) return;

      const nextTop = next.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(next).scrollMarginTop || '0');
      const pos = window.scrollY;

      const goDown = e.deltaY > 0 && pos < nextTop - 4;
      const goUp = e.deltaY < 0 && pos > 4 && pos <= nextTop + 4;
      if (!goDown && !goUp) return;

      e.preventDefault();
      if (locked) return;
      locked = true;
      window.scrollTo({ top: goDown ? nextTop : 0, behavior: 'smooth' });
      clearTimeout(unlockTimer);
      unlockTimer = setTimeout(() => (locked = false), 900);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      clearTimeout(unlockTimer);
    };
  }, []);

  const letters = hero.name.replace(/\s+/g, '_').split('');

  return (
    <section ref={sectionRef} className="relative w-full h-[100svh]">
      <div className="h-full pt-[6vh] pb-[14vh] flex flex-col items-start justify-center px-[16px] max-w-[1400px] mx-auto gap-[clamp(20px,3.2vh,36px)] w-full">
        {/* Screen readers and search engines get the plain name; the animated letters are decorative */}
        <p className="font-[family-name:var(--font-jetBrains)] text-[13px] lg:text-[15px] uppercase tracking-[0.3em] text-accent">
          <span className="sr-only">{hero.name}. </span>
          <span aria-hidden="true">
            {letters.map((letter, index) => (
              <motion.span key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 + index * 0.02 }}>
                {letter}
              </motion.span>
            ))}
          </span>
        </p>

        <h1 className="font-bold uppercase whitespace-pre-line text-[clamp(34px,6.4vw,112px)] leading-[0.92] tracking-[-0.035em]">
          {hero.headline}
        </h1>

        <motion.div
          className="flex flex-wrap gap-[14px] mt-[clamp(12px,3vh,40px)]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href={PERSON.cv}
            download
            className="flex items-center gap-[10px] font-bold uppercase tracking-[0.08em] text-[15px] bg-accent text-deep px-[24px] py-[13px] rounded-full hover:opacity-90"
          >
            <FaDownload aria-hidden="true" /> {hero.downloadCv}
          </a>
          <Link
            href="#contact"
            className="flex items-center gap-[10px] font-bold uppercase tracking-[0.08em] text-[15px] border border-line px-[24px] py-[13px] rounded-full hover:border-accent"
          >
            <FaArrowRight aria-hidden="true" /> {hero.contact}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
