"use client";

import { motion } from "framer-motion";

export function SectionHeading({
  eyebrow,
  title,
  description,
  number,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  number?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-12 max-w-2xl"
    >
      <span className="inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300">
        {number ? <span className="text-zinc-400 dark:text-zinc-500">{number}</span> : null}
        <span aria-hidden className="h-px w-8 bg-brand-400" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
