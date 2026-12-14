import type { Metadata } from "next"
import { headers } from "next/headers"
import { Playfair_Display, Source_Sans_3 } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { WhatsAppButton } from "@/components/WhatsAppButton"
import { SessionProvider } from "@/components/SessionProvider"
import { SITIO_PAUSADO } from "@/lib/sitio-pausado"

const DEFAULT_OG = {
  title: "Arriendos Puerto Pacífico | Arriendo en Viña del Mar, Dalal Saleme",
  description: "5 departamentos en arriendo primera línea de playa. Entra y reserva.",
  image: "/og-image.png",
}

async function getSettings() {
  try {
    const headersList = await headers()
    const host = headersList.get("host") || "localhost:3000"
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http"
    const base = `${protocol}://${host}`
    const res = await fetch(`${base}/api/settings`, { cache: "no-store" })
    const data = await res.json()
    return data
  } catch {
    return null
  }
}

const NAV_ITEMS_FALLBACK: { href: string; label: string }[] = [
  { href: "/departamentos/4c-torre-galapagos", label: "4 C Torre Galápagos" },
  { href: "/departamentos/13d-torre-cabo-hornos", label: "13 D Torre Cabo de Hornos" },
  { href: "/departamentos/17c-torre-isla-grande", label: "17 C Torre Isla Grande" },
  { href: "/departamentos/16c-torre-juan-fernandez", label: "16 C Torre Juan Fernández" },
  { href: "/departamentos/16d-juan-fernandez", label: "16 D Juan Fernández" },
  { href: "/departamentos/18c-torre-juan-fernandez", label: "18 C Torre Juan Fernández" },
]

async function getNavItems() {
  try {
    const headersList = await headers()
    const host = headersList.get("host") || "localhost:3000"
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http"
    const base = `${protocol}://${host}`
    const res = await fetch(`${base}/api/departamentos`, { cache: "no-store" })
    const data = await res.json()
    if (Array.isArray(data) && data.length > 0) {
      return data.map((d: { slug: string; name: string }) => ({
        href: `/departamentos/${d.slug}`,
        label: d.name,
      }))
    }
  } catch {
    // fallback
  }
  return NAV_ITEMS_FALLBACK
}

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers()
  if (SITIO_PAUSADO && headersList.get("x-sitio-pausado") === "1") {
    const title = "Arriendos Puerto Pacífico"
    const description = "Por ahora no estamos disponibles. Volveremos en el futuro."
    return {
      title,
      description,
      robots: { index: false, follow: false },
      openGraph: {
        title,
        description,
        url: "https://www.condominiopuertopacifico.cl",
        siteName: "Arriendos Puerto Pacífico",
        locale: "es_CL",
      },
      twitter: {
        card: "summary",
        title,
        description,
      },
      metadataBase: new URL("https://www.condominiopuertopacifico.cl"),
    }
  }

  const settings = await getSettings()
  const title = settings?.ogTitle ?? DEFAULT_OG.title
  const description = settings?.ogDescription ?? DEFAULT_OG.description
  const image = settings?.ogImage ?? DEFAULT_OG.image
  const imageUrl = image.startsWith("http")
    ? image
    : `https://www.condominiopuertopacifico.cl${image.startsWith("/") ? image : `/${image}`}`
  return {
    title,
    description,
    keywords: [
      "departamentos arriendo",
      "Viña del Mar",
      "Puerto Pacífico",
      "Las Salinas",
      "arriendo vacacional",
    ],
    openGraph: {
      title,
      description,
      url: "https://www.condominiopuertopacifico.cl",
      siteName: "Arriendos Puerto Pacífico",
      locale: "es_CL",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    metadataBase: new URL("https://www.condominiopuertopacifico.cl"),
  }
}

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
})

const sourceSans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
})


export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headersList = await headers()
  const pausado = SITIO_PAUSADO && headersList.get("x-sitio-pausado") === "1"

  if (pausado) {
    return (
      <html lang="es" className={`${playfair.variable} ${sourceSans.variable}`}>
        <body className="font-sans antialiased bg-tita-verde-oscuro">{children}</body>
      </html>
    )
  }

  const navItems = await getNavItems()
  return (
    <html lang="es" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body className="font-sans antialiased">
        <SessionProvider>
          <div className="print:hidden">
            <Header initialNavItems={navItems} />
          </div>
          <main className="min-h-screen pt-16 md:pt-20 print:pt-0">{children}</main>
          <div className="print:hidden">
            <Footer />
            <WhatsAppButton />
          </div>
        </SessionProvider>
      </body>
    </html>
  )
}
