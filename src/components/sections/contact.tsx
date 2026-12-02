"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Loader2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile } from "@/data/profile";

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (!FORM_ENDPOINT) {
      // Sin endpoint configurado: abrir el cliente de correo con el mensaje armado.
      const subject = String(formData.get("subject") ?? "");
      const body = [
        String(formData.get("message") ?? ""),
        "",
        "—",
        String(formData.get("name") ?? ""),
        String(formData.get("email") ?? ""),
      ].join("\n");
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="border-t border-brand-100/70 bg-white/50 py-24 dark:border-zinc-800/70 dark:bg-zinc-900/30">
      <Container>
        <SectionHeading
          eyebrow="Contacto"
          number="04"
          title="Hablemos"
          description="¿Tenés un proyecto en mente? Contame de qué se trata y me pongo en contacto."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="space-y-5">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  <Mail className="h-4 w-4" />
                </span>
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/[^+0-9]/g, "")}`}
                className="flex items-center gap-3 text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  <Phone className="h-4 w-4" />
                </span>
                {profile.phone}
              </a>
              <p className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  <MapPin className="h-4 w-4" />
                </span>
                {profile.location}
              </p>
            </div>

            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-mint-300 bg-mint-100/80 px-5 py-2.5 text-sm font-semibold text-mint-700 transition-colors hover:bg-mint-100 dark:border-mint-500/30 dark:bg-mint-500/10 dark:text-mint-300 dark:hover:bg-mint-500/20"
            >
              <MessageCircle className="h-4 w-4" />
              Escribime por WhatsApp
            </a>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-3 dark:border-zinc-800 dark:bg-zinc-900/70"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Asunto
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                placeholder="¿En qué te puedo ayudar?"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full resize-none rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                placeholder="Contame más sobre tu idea o proyecto..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Enviar mensaje
            </button>

            {status === "success" ? (
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                ¡Mensaje enviado! Te responderé a la brevedad.
              </p>
            ) : null}
            {status === "error" ? (
              <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
                Ocurrió un error al enviar el mensaje. Intentá nuevamente o escribime a {profile.email}.
              </p>
            ) : null}
          </motion.form>
        </div>
      </Container>
    </section>
  );
}
