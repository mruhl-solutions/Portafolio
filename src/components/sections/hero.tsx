"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LinkedinIcon } from "@/components/icons";
import { profile } from "@/data/profile";

const socialButton =
  "flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:border-brand-500 hover:text-brand-700 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-brand-400 dark:hover:text-brand-300";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[90vh] items-center overflow-hidden"
    >
      <Container className="grid items-center gap-14 py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.div {...fadeUp(0)} className="mb-8 flex items-center gap-4">
            <Image
              src="/projects/mati.jpeg"
              alt={profile.name}
              width={96}
              height={96}
              priority
              className="h-16 w-16 rounded-2xl border border-zinc-300 object-cover sm:h-20 sm:w-20 dark:border-zinc-700"
            />
            <div className="font-mono text-xs uppercase leading-relaxed tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              <p>{profile.role}</p>
              <p className="text-brand-700 dark:text-brand-300">{profile.location}</p>
            </div>
          </motion.div>

          <motion.h1
            {...fadeUp(0.05)}
            className="font-display text-6xl leading-[0.95] tracking-tight text-zinc-900 sm:text-8xl dark:text-zinc-50"
          >
            Matías Agustín{" "}
            <span className="italic text-brand-600 dark:text-brand-300">Ruhl</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.15)}
            className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400"
          >
            {profile.tagline}
          </motion.p>

          <motion.div {...fadeUp(0.2)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-zinc-50 transition-all hover:-translate-y-0.5 hover:bg-brand-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-brand-200"
            >
              Ver proyectos
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-brand-500 hover:text-brand-700 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
            >
              Contactar
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.dl
            {...fadeUp(0.25)}
            className="mt-12 grid max-w-lg grid-cols-3 border-t border-zinc-300 pt-6 dark:border-zinc-800"
          >
            {profile.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={i > 0 ? "border-l border-zinc-300 pl-5 dark:border-zinc-800" : ""}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-4xl leading-none text-zinc-900 dark:text-zinc-50">
                  {stat.value}
                </dd>
                <p aria-hidden className="mt-2 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex items-center gap-3"
          >
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className={socialButton}
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.socials.instagramDev}
              target="_blank"
              rel="noreferrer"
              aria-label="mruhl.code en Instagram"
              className="flex h-11 items-center gap-2 rounded-full border border-zinc-300 py-1 pl-1 pr-4 text-zinc-700 transition-colors hover:border-brand-500 hover:text-brand-700 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-brand-400 dark:hover:text-brand-300"
            >
              <Image
                src="/brand/mruhl-code-medal.jpg"
                alt="mruhl.code"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span className="text-sm font-medium">@mruhl.code</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className={socialButton}
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="relative hidden h-[26rem] lg:block"
          aria-hidden
        >
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-linear-to-br from-brand-200/70 via-mint-100/70 to-peach-100/80 blur-2xl dark:from-brand-500/15 dark:via-mint-500/10 dark:to-peach-500/10" />
          <a
            href="#proyectos"
            tabIndex={-1}
            className="animate-float-slow absolute right-0 top-2 block w-[92%] -rotate-3 overflow-hidden rounded-xl border border-white/80 shadow-[0_24px_60px_-20px_rgba(28,27,24,0.45)] ring-1 ring-zinc-200 transition-transform duration-300 hover:rotate-0 dark:border-zinc-700 dark:ring-zinc-800"
          >
            <Image
              src="/projects/reactivate/1.jpg"
              alt=""
              width={1400}
              height={788}
              sizes="(min-width: 1024px) 380px, 0px"
              className="h-auto w-full"
            />
          </a>
          <a
            href="#proyectos"
            tabIndex={-1}
            style={{ animationDelay: "-3.5s" }}
            className="animate-float-slow absolute bottom-2 left-0 block w-[92%] rotate-2 overflow-hidden rounded-xl border border-white/80 shadow-[0_24px_60px_-20px_rgba(28,27,24,0.5)] ring-1 ring-zinc-200 transition-transform duration-300 hover:rotate-0 dark:border-zinc-700 dark:ring-zinc-800"
          >
            <Image
              src="/projects/cardiototal/cardiototal-01.jpg"
              alt=""
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 380px, 0px"
              className="h-auto w-full"
            />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
