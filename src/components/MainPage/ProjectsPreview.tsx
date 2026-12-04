'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { ViewProject } from "@/lib/projects";

type Props = { locale: Locale; data: Dictionary['preview']; projects: ViewProject[] };

export default function ProjectsPreview({ locale, data, projects }: Props) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start -15%', 'end end'],
  })

  const x = useTransform(scrollYProgress, [0, 1], ['10%', `-100%`])

  const length = projects.length + 1
  return (
    <section
      className="w-full max-w-[100vw] text-white px-[16px] py-[80px] lg:py-[120px] z-[4] relative flex flex-col items-center"
      style={{ height: `calc(60vh * ${length})` }}
      ref={containerRef}
      aria-labelledby="selected-work"
    >
      <h2 id="selected-work" className="text-[11vw] font-bold mx-auto text-center uppercase tracking-[-0.035em] leading-[0.84] mb-[56px] lg:mb-[96px]">
        {data.title}
      </h2>

      <div className="sticky top-[10vh] md:top-[16vh] z-[-1] w-full overflow-hidden h-[80vh] flex justify-start">
        <motion.ul style={{ x }} transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }} className="flex gap-[10vw] px-[16px]">
          {projects.map((project, i) => (
            <li key={project.slug} className="min-w-[70vw] lg:min-w-[50vw] h-[60vh]">
              <Link href={`/${locale}/projects`}
                className="w-full h-full flex items-center justify-center relative"
              >
                <Image src={project.imgUrl} alt={project.title} width={1000} height={900}
                  sizes="(min-width: 1024px) 50vw, 70vw"
                  // The slider moves sideways, so lazy loading would wait until each card slides in
                  loading="eager"
                  fetchPriority={i < 2 ? 'high' : 'auto'}
                  className="w-full h-full mx-auto object-cover rounded-sm" />
                <span className="absolute bottom-[-9vh] right-[-10px] whitespace-nowrap text-[26px] md:text-[44px] lg:text-[64px] font-bold uppercase tracking-[-0.03em]">
                  {project.title}
                </span>
              </Link>
            </li>
          ))}
          <li className="min-w-[70vw] lg:min-w-[50vw] h-[60vh]">
            <Link href={`/${locale}/projects`}
              className="w-full h-full rounded-xl flex items-center justify-center gap-[12px] text-[20px] lg:text-[60px] uppercase font-[family-name:var(--font-jetBrains)]"
            >
              {data.all}
              <FaArrowRight aria-hidden="true" />
            </Link>
          </li>
        </motion.ul>
      </div>
    </section>
  );
}
