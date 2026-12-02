export function SiteBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f7f4ee] dark:bg-zinc-950"
    >
      {/* washes suaves de color: degradados simples, sin blur ni animación */}
      <div className="absolute inset-0 bg-[radial-gradient(48rem_34rem_at_0%_0%,rgba(156,196,180,0.34),transparent_70%),radial-gradient(40rem_30rem_at_100%_20%,rgba(179,209,230,0.30),transparent_70%),radial-gradient(40rem_28rem_at_30%_100%,rgba(246,207,166,0.30),transparent_70%)] dark:bg-[radial-gradient(48rem_34rem_at_0%_0%,rgba(74,138,117,0.16),transparent_70%),radial-gradient(40rem_30rem_at_100%_20%,rgba(91,154,196,0.08),transparent_70%),radial-gradient(40rem_28rem_at_30%_100%,rgba(227,154,88,0.07),transparent_70%)]" />

      {/* textura sutil de puntos */}
      <div className="absolute inset-0 opacity-[0.5] [background-image:radial-gradient(rgba(28,27,24,0.10)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)] dark:opacity-[0.35] dark:[background-image:radial-gradient(rgba(255,255,255,0.10)_1px,transparent_1px)]" />
    </div>
  );
}
