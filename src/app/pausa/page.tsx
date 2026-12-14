import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Arriendos Puerto Pacífico",
  description: "Por ahora no estamos disponibles. Volveremos en el futuro.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Arriendos Puerto Pacífico",
    description: "Por ahora no estamos disponibles. Volveremos en el futuro.",
    url: "https://www.condominiopuertopacifico.cl",
    siteName: "Arriendos Puerto Pacífico",
    locale: "es_CL",
  },
}

export default function PausaPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-tita-verde-oscuro text-tita-beige">
      <div
        className="absolute inset-0 bg-tita-verde-oscuro bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/hero-portada.png')" }}
        role="img"
        aria-label="Puerto Pacífico, Viña del Mar"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-tita-verde-oscuro/80 via-tita-verde-oscuro/88 to-tita-verde-oscuro" />
      <div className="pointer-events-none absolute inset-4 border border-tita-oro/40 md:inset-8" />
      <div className="pointer-events-none absolute inset-6 border border-tita-oro/15 md:inset-11" />

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-8 py-24 text-center">
        <p className="animate-fade-in-up text-[11px] uppercase tracking-[0.42em] text-tita-oro md:text-xs">
          Puerto Pacífico · Viña del Mar
        </p>

        <div className="my-8 flex items-center gap-4" aria-hidden>
          <span className="h-px w-10 bg-tita-oro/80 md:w-16" />
          <span className="h-1.5 w-1.5 rotate-45 bg-tita-oro shadow-oro-glow" />
          <span className="h-px w-10 bg-tita-oro/80 md:w-16" />
        </div>

        <h1 className="animate-fade-in-up font-display text-4xl font-bold leading-[1.12] tracking-tight text-tita-beige md:text-6xl">
          Por ahora
          <span className="mt-3 block font-medium text-tita-beige/95">no estamos disponibles</span>
        </h1>

        <p className="animate-fade-in-up mt-8 font-display text-xl italic text-tita-beige/80 md:text-2xl">
          Volveremos en el futuro.
        </p>

        <p className="mt-16 text-[11px] uppercase tracking-[0.32em] text-tita-beige/55">
          Arriendos Puerto Pacífico
        </p>
      </main>
    </div>
  )
}
