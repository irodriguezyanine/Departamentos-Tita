"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Waves,
  MapPin,
  Droplets,
  Dumbbell,
  Car,
  ShieldCheck,
  Building2,
  Shirt,
  Bed,
  Bath,
} from "lucide-react"
import { AmenityGalleryModal } from "@/components/AmenityGalleryModal"
import Image from "next/image"
import { getDepartamentoBySlug } from "@/data/departamentos-static"
import { SITIO_PAUSADO } from "@/lib/sitio-pausado"

const MapWithMarker = dynamic(() => import("@/components/MapWithMarker").then((m) => m.MapWithMarker), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-slate-100 text-slate-500">
      Cargando mapa...
    </div>
  ),
})

interface DeptFromApi {
  slug: string
  name: string
  precio?: number
  dormitorios?: number
  banos?: number
  imagenes?: { url: string; orden?: number }[]
}

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

export default function HomePage() {
  const [deptsFromApi, setDeptsFromApi] = useState<DeptFromApi[]>([])
  const [mostrarPrecio, setMostrarPrecio] = useState(!SITIO_PAUSADO)
  const [nuestraHistoria, setNuestraHistoria] = useState<{
    imagenUrl: string
    titulo: string
    texto1: string
    texto2: string
  } | null>(null)
  const [galerias, setGalerias] = useState<
    { id: string; titulo: string; descripcion: string; fotos: { url: string }[] }[]
  >([])
  const [modalAmenidad, setModalAmenidad] = useState<{
    id: string
    titulo: string
    descripcion: string
    fotos: { url: string }[]
  } | null>(null)

  useEffect(() => {
    fetch("/api/departamentos")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setDeptsFromApi(data)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (!SITIO_PAUSADO && typeof data.mostrarPrecio === "boolean") setMostrarPrecio(data.mostrarPrecio)
        if (data.nuestraHistoria) setNuestraHistoria(data.nuestraHistoria)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    fetch("/api/galerias-amenidades")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setGalerias(data)
      })
      .catch(() => {})
  }, [])

  const DEPARTAMENTOS =
    deptsFromApi.length > 0
      ? deptsFromApi.map((d) => ({ slug: d.slug, name: d.name }))
      : [
          { slug: "4c-torre-galapagos", name: "4 C Torre Galápagos" },
          { slug: "13d-torre-cabo-hornos", name: "13 D Torre Cabo de Hornos" },
          { slug: "17c-torre-isla-grande", name: "17 C Torre Isla Grande" },
          { slug: "16c-torre-juan-fernandez", name: "16 C Torre Juan Fernández" },
          { slug: "18c-torre-juan-fernandez", name: "18 C Torre Juan Fernández" },
        ]

  const getThumbUrl = (slug: string) => {
    const fromApi = deptsFromApi.find((d) => d.slug === slug)
    if (fromApi?.imagenes?.length) {
      const sorted = [...fromApi.imagenes].sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
      return sorted[0].url
    }
    const staticDept = getDepartamentoBySlug(slug)
    return staticDept?.imagenes?.[0]?.url
  }

  const getDeptData = (slug: string) => {
    const fromApi = deptsFromApi.find((d) => d.slug === slug)
    const staticDept = getDepartamentoBySlug(slug)
    return {
      precio: fromApi?.precio ?? staticDept?.precio ?? 90000,
      dormitorios: fromApi?.dormitorios ?? staticDept?.dormitorios ?? 4,
      banos: fromApi?.banos ?? staticDept?.banos ?? 3,
    }
  }

  const formatPrecio = (n: number) =>
    new Intl.NumberFormat("es-CL", { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n)

  return (
    <div>
      {/* Hero - Estilo Colliers: imagen de fondo con overlay rectangular verde oscuro */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Imagen de fondo - Vista panorámica Puerto Pacífico (cubre toda la sección) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-tita-verde-oscuro"
          style={{ backgroundImage: "url('/assets/hero-portada.png')" }}
          role="img"
          aria-label="Arriendos Puerto Pacífico, Viña del Mar"
        />
        {/* Overlay verde oscuro cubriendo toda la pantalla sobre la imagen */}
        <div className="absolute inset-0 bg-tita-verde-oscuro/75" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 lg:px-16 py-16 text-left text-tita-beige">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm uppercase tracking-widest text-tita-beige/80 mb-3"
          >
            Puerto Pacífico · Viña del Mar
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-tita-beige"
          >
            Arriendos Puerto Pacífico
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-tita-beige/90 mb-8 max-w-xl"
          >
            Más de 20 años de servicio excepcional en el corazón de Viña del Mar
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="#departamentos"
              className="px-8 py-4 bg-tita-verde-oscuro text-tita-beige font-semibold rounded-full border-2 border-tita-oro hover:bg-tita-verde-medio hover:shadow-oro-glow transition-all"
            >
              Ver departamentos
            </Link>
            <Link
              href="#condominio"
              className="px-8 py-4 bg-tita-verde-oscuro text-tita-beige font-semibold rounded-full border-2 border-tita-oro hover:bg-tita-verde-medio hover:shadow-oro-glow transition-all"
            >
              Conocer el condominio
            </Link>
          </motion.div>
          <motion.a
            href="mailto:dalal@vtr.net"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="inline-block mt-8 text-tita-beige hover:text-tita-oro-claro transition-colors text-sm"
          >
            — Contáctanos —
          </motion.a>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Nuestra historia */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                initial: { opacity: 0, x: -40 },
                animate: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl max-w-sm mx-auto md:mx-0">
                {nuestraHistoria?.imagenUrl ? (
                  nuestraHistoria.imagenUrl.startsWith("http") ? (
                    <img
                      src={nuestraHistoria.imagenUrl}
                      alt="Dalal Saleme y Enrique Yanine - Dueños de Arriendos Puerto Pacífico"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <Image
                      src={nuestraHistoria.imagenUrl}
                      alt="Dalal Saleme y Enrique Yanine - Dueños de Arriendos Puerto Pacífico"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                    />
                  )
                ) : (
                  <Image
                    src="/assets/TITA Foto perfil.jpeg"
                    alt="Dalal Saleme y Enrique Yanine - Dueños de Arriendos Puerto Pacífico"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                )}
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-tita-accent/20 rounded-2xl -z-10" />
            </motion.div>
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                initial: { opacity: 0, x: 40 },
                animate: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-tita-verde mb-6">
                {nuestraHistoria?.titulo ?? "Nuestra historia"}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                {(nuestraHistoria?.texto1 ?? "Con más de **20 años de experiencia**, Dalal Saleme y Enrique Yanine ofrecen un **servicio excepcional** en el corazón de Viña del Mar.")
                  .split(/(\*\*.+?\*\*)/g)
                  .map((part, i) =>
                    part.startsWith("**") && part.endsWith("**") ? (
                      <strong key={i}>{part.slice(2, -2)}</strong>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  )}
              </p>
              <p className="text-slate-600 leading-relaxed">
                {(nuestraHistoria?.texto2 ?? "Cada departamento es cuidado con dedicación para que tu estadía sea inolvidable. Conocemos cada rincón del condominio y estamos comprometidos con tu comodidad y satisfacción.")
                  .split(/(\*\*.+?\*\*)/g)
                  .map((part, i) =>
                    part.startsWith("**") && part.endsWith("**") ? (
                      <strong key={i}>{part.slice(2, -2)}</strong>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  )}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Condominio */}
      <section id="condominio" className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-tita-verde mb-4">
              Arriendos Puerto Pacífico
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Emplazado en una de las mejores zonas de Viña del Mar, con comodidad y confort
              excepcionales.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {(
              [
                { id: "piscinas", icon: Droplets, defaultTitle: "4 Piscinas", defaultDesc: "Dos para adultos y dos para niños" },
                { id: "gimnasio", icon: Dumbbell, defaultTitle: "Gimnasio", defaultDesc: "Equipado para tu rutina" },
                { id: "estacionamiento", icon: Car, defaultTitle: "Estacionamiento", defaultDesc: "Para visitas y residentes" },
                { id: "conserjeria", icon: ShieldCheck, defaultTitle: "Conserjería 24 hrs", defaultDesc: "Seguridad y atención permanente" },
                { id: "sala_usos_multiples", icon: Waves, defaultTitle: "Sala de usos múltiples", defaultDesc: "Espacios compartidos" },
                { id: "lavanderia", icon: Shirt, defaultTitle: "Lavandería", defaultDesc: "Comodidad total" },
              ] as const
            ).map((item, i) => {
              const galeria = galerias.find((g) => g.id === item.id)
              const titulo = galeria?.titulo || item.defaultTitle
              const desc = galeria?.descripcion || item.defaultDesc
              const fotos = galeria?.fotos ?? []
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  animate={{
                    boxShadow: [
                      "0 2px 8px -2px rgb(0 0 0 / 0.06)",
                      "0 6px 16px -4px rgb(0 0 0 / 0.1)",
                      "0 2px 8px -2px rgb(0 0 0 / 0.06)",
                    ],
                  }}
                  transition={{
                    delay: i * 0.05,
                    duration: 0.5,
                    boxShadow: { duration: 2.5, repeat: Infinity, repeatType: "reverse" },
                  }}
                  whileHover={{
                    scale: 1.04,
                    y: -6,
                    boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                    borderColor: "rgba(180, 140, 70, 0.6)",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.98, transition: { duration: 0.1 } }}
                  onClick={() => setModalAmenidad({ id: item.id, titulo, descripcion: desc, fotos })}
                  className="bg-white p-6 rounded-xl border-2 border-slate-100 cursor-pointer select-none group"
                >
                  <motion.span
                    className="inline-block"
                    whileHover={{ scale: 1.1, rotate: 2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <item.icon className="w-10 h-10 text-tita-verde mb-3" />
                  </motion.span>
                  <h3 className="font-semibold text-slate-800 mb-1 group-hover:text-tita-verde transition-colors">{titulo}</h3>
                  <p className="text-slate-600 text-sm">{desc}</p>
                  <p className="text-tita-oro/80 text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Haz clic para ver galería →
                  </p>
                </motion.div>
              )
            })}
          </div>

          {modalAmenidad && (
            <AmenityGalleryModal
              isOpen={!!modalAmenidad}
              onClose={() => setModalAmenidad(null)}
              titulo={modalAmenidad.titulo}
              descripcion={modalAmenidad.descripcion}
              fotos={modalAmenidad.fotos}
            />
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border-2 border-slate-100"
          >
            <p className="text-slate-600 leading-relaxed text-lg mb-6">
              Además, el condominio cuenta con <strong>dos mesas de billar</strong>,{" "}
              <strong>mesa de ping pong</strong> y <strong>juegos para niños</strong>. La
              ubicación es ideal para caminar por Viña, practicar deportes, y disfrutar frente a
              la playa y la recta Las Salinas.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg mb-6">
              A pasos del centro comercial Marina Arauco, bancos, farmacias, supermercados,
              restaurantes y bares. Podrás disfrutar de los <strong>fuegos artificiales en Año
              Nuevo</strong> y contemplar los <strong>mágicos atardeceres</strong> que Viña del
              Mar tiene para ofrecer.
            </p>
            <div className="flex items-center gap-3 text-tita-verde">
              <MapPin className="w-6 h-6 flex-shrink-0" />
              <p className="font-medium">
                Av. Jorge Montt 1598, Viña del Mar, Valparaíso · Frente a playa Las Salinas
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Departamentos */}
      <section id="departamentos" className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-tita-verde mb-4">
              Nuestros departamentos
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              {mostrarPrecio ? "Cada uno con su propia personalidad. Desde $90.000 la noche." : "Cada uno con su propia personalidad."}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEPARTAMENTOS.map((dept, i) => {
              const thumbUrl = getThumbUrl(dept.slug)
              const { precio, dormitorios, banos } = getDeptData(dept.slug)
              return (
              <motion.div
                key={dept.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={`/departamentos/${dept.slug}`}
                  className="block group"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 mb-4 relative border-2 border-slate-200 group-hover:border-tita-oro transition-colors">
                    {thumbUrl ? (
                      <Image
                        src={thumbUrl}
                        alt={dept.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-tita-verde/20 to-tita-verde-medio/20 flex items-center justify-center">
                        <Building2 className="w-16 h-16 text-tita-verde/50" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-800 group-hover:text-tita-verde transition-colors">
                    {dept.name}
                  </h3>
                  <div className="flex items-center justify-between gap-3 mt-1 flex-wrap">
                    {mostrarPrecio && (
                      <p className="text-tita-verde font-medium">Desde ${formatPrecio(precio)} / noche</p>
                    )}
                    <div className="flex items-center gap-4 text-slate-500 text-sm">
                      <span className="flex items-center gap-1.5">
                        <Bed className="w-4 h-4" />
                        {dormitorios} piezas
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Bath className="w-4 h-4" />
                        {banos} baños
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )})}
          </div>
        </div>
      </section>

      {/* Mapa - Cómo llegar */}
      <section id="ubicacion" className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-tita-verde mb-4">
              Cómo llegar
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mb-2">
              Arriendos Puerto Pacífico
            </p>
            <p className="text-tita-verde font-medium flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5" />
              Av. Jorge Montt 1598, Viña del Mar, Valparaíso
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl border-2 border-slate-200 h-[400px] md:h-[450px]"
          >
            <MapWithMarker />
          </motion.div>
          <div className="text-center mt-4">
            <p className="text-slate-500 text-sm">
              Frente a playa Las Salinas · A pasos de Marina Arauco
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Av.+Jorge+Montt+1598,+Viña+del+Mar,+Chile"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-tita-verde hover:text-tita-verde-medio font-medium text-sm"
            >
              Abrir en Google Maps →
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-tita-verde-oscuro border-t-2 border-tita-oro">
        <div className="max-w-4xl mx-auto px-4 text-center text-tita-beige">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold mb-6"
          >
            ¿Listo para tu próxima estadía?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl text-tita-beige/90 mb-10"
          >
            Contáctanos y reserva tu departamento en Puerto Pacífico
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <a
              href="mailto:dalal@vtr.net"
              className="inline-block px-10 py-4 bg-tita-verde-oscuro text-tita-beige font-semibold rounded-full border-2 border-tita-oro hover:bg-tita-verde-medio hover:shadow-oro-glow transition-all"
            >
              Contactar
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
