"use client"

import { useEffect, useState, useMemo } from "react"
import Link from "next/link"
import { Pencil, ExternalLink, Layout, Building2, MoreVertical, Loader2, Plus, Eye, EyeOff } from "lucide-react"
import { getEstacionamientos, formatEstacionamientos, COSTO_ESTACIONAMIENTO_DIARIO } from "@/data/estacionamientos"
import { formatPrecioConUsd, formatPrecioCLP } from "@/lib/precios"
import { useTableFilters, TableSearchBar } from "@/components/admin/TableFilters"

interface Departamento {
  _id: string
  name: string
  slug: string
  torre: string
  precio: number
  disponible: boolean
  imagenes: { url: string }[]
}

export default function AdminDepartamentosPage() {
  const [departamentos, setDepartamentos] = useState<Departamento[]>([])
  const [loading, setLoading] = useState(true)
  const [seeding, setSeeding] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [usdPerClp, setUsdPerClp] = useState<number | null>(null)
  const [mostrarPrecio, setMostrarPrecio] = useState(true)

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => setMostrarPrecio(data.mostrarPrecio ?? true))
      .catch(() => {})
  }, [])

  const toggleMostrarPrecio = async () => {
    const nuevo = !mostrarPrecio
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mostrarPrecio: nuevo }),
      })
      if (res.ok) setMostrarPrecio(nuevo)
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    fetch("/api/tipo-cambio")
      .then((res) => res.json())
      .then((data) => setUsdPerClp(data?.usdPerClp ?? null))
      .catch(() => setUsdPerClp(null))
  }, [])

  const fetchDepartamentos = () => {
    fetch("/api/admin/departamentos")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setDepartamentos(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  useEffect(() => {
    fetchDepartamentos()
  }, [])

  const handleInicializar = async () => {
    setSeeding(true)
    try {
      const res = await fetch("/api/seed", { method: "POST" })
      const data = await res.json()
      if (data.success) fetchDepartamentos()
    } catch (e) {
      console.error(e)
    }
    setSeeding(false)
  }

  const formatPrecio = (n: number) =>
    formatPrecioConUsd(n, usdPerClp)

  const columns = [
    { key: "name", label: "Departamento", getValue: (d: Departamento) => d.name, filterable: true },
    { key: "torre", label: "Torre", getValue: (d: Departamento) => d.torre, filterable: true },
    { key: "estado", label: "Estado", getValue: (d: Departamento) => (d.disponible ? "Disponible" : "No disponible"), filterable: true },
  ]
  const getSearchText = (d: Departamento) =>
    [d.name, d.torre, d.precio, d.imagenes?.length, d.disponible ? "Disponible" : "No disponible"].join(" ")
  const {
    filteredData,
    search,
    setSearch,
    columnFilters,
    setColumnFilter,
    uniqueValues,
    clearFilters,
    hasActiveFilters,
  } = useTableFilters(departamentos, columns, getSearchText)

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-slate-500">Cargando...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">
            Departamentos
          </h1>
          <p className="text-slate-600 text-lg mt-1">Toca Editar para modificar un departamento</p>
        </div>
        <Link
          href="/admin/departamentos/nuevo"
          className="flex items-center justify-center gap-2 px-6 py-4 bg-tita-primary text-white rounded-xl hover:bg-tita-primary/90 text-base font-semibold min-h-[52px]"
        >
          <Plus className="w-5 h-5" />
          Nuevo departamento
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {departamentos.length > 0 && (
          <>
        <TableSearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por departamento, torre, precio..."
          resultCount={filteredData.length}
          totalCount={departamentos.length}
          onClear={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />
        {/* Vista móvil: tarjetas */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredData.map((d) => (
            <div key={d._id} className="p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-semibold text-slate-800 text-lg">{d.name}</h3>
                  <p className="text-slate-500 text-base mt-1">{d.torre}</p>
                </div>
                <span
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-base font-semibold ${
                    d.disponible ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {d.disponible ? "Disponible" : "No disponible"}
                </span>
              </div>
              <div className="flex flex-col gap-1 text-sm text-slate-600 mb-4">
                <span>{formatPrecio(d.precio)} / noche</span>
                <span>{d.imagenes?.length || 0} fotos</span>
                <span className="text-slate-500">
                  Estac.: {formatEstacionamientos(getEstacionamientos(d.name))}
                  {getEstacionamientos(d.name).length > 0 && (
                    <> · ${formatPrecioCLP(COSTO_ESTACIONAMIENTO_DIARIO)}/día</>
                  )}
                </span>
              </div>
              <div className="flex gap-3 mt-4">
                <Link
                  href={`/admin/departamentos/${d._id}/editar`}
                  className="flex-1 flex items-center justify-center gap-2 py-4 bg-tita-primary text-white rounded-xl text-base font-semibold min-h-[52px]"
                >
                  <Pencil className="w-4 h-4" />
                  Editar
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setOpenMenu(openMenu === d._id ? null : d._id)}
                    className="p-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                    title="Más opciones"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                  {openMenu === d._id && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setOpenMenu(null)}
                      />
                      <div className="absolute right-0 top-full mt-1 py-1 bg-white rounded-lg shadow-lg border border-slate-200 z-20 min-w-[180px]">
                        <Link
                          href={`/admin/departamentos/${d._id}/layout`}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                          onClick={() => setOpenMenu(null)}
                        >
                          <Layout className="w-4 h-4" />
                          Editor de layout
                        </Link>
                        <Link
                          href={`/departamentos/${d.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                          onClick={() => setOpenMenu(null)}
                        >
                          <ExternalLink className="w-4 h-4" />
                          Ver página pública
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Vista desktop: tabla */}
        <div className="hidden md:block overflow-x-auto scrollbar-hide">
          <table className="w-full min-w-[720px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-2 text-sm font-semibold text-slate-700">
                  <div className="flex flex-col gap-1">
                    <span>Departamento</span>
                    <select
                      value={columnFilters["name"] ?? ""}
                      onChange={(e) => setColumnFilter("name", e.target.value)}
                      className="text-xs py-1.5 px-2 rounded border border-slate-200 bg-white"
                    >
                      <option value="">Todos</option>
                      {Array.from(uniqueValues["name"] || []).sort().map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                </th>
                <th className="text-left px-4 py-2 text-sm font-semibold text-slate-700">
                  <div className="flex flex-col gap-1">
                    <span>Torre</span>
                    <select
                      value={columnFilters["torre"] ?? ""}
                      onChange={(e) => setColumnFilter("torre", e.target.value)}
                      className="text-xs py-1.5 px-2 rounded border border-slate-200 bg-white"
                    >
                      <option value="">Todos</option>
                      {Array.from(uniqueValues["torre"] || []).sort().map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                </th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-slate-700">
                  <div className="flex items-center gap-2">
                    Precio
                    <button
                      onClick={toggleMostrarPrecio}
                      className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-normal transition-colors ${
                        mostrarPrecio ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                      }`}
                      title={mostrarPrecio ? "Ocultar precio en home y páginas públicas" : "Mostrar precio en home y páginas públicas"}
                    >
                      {mostrarPrecio ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      {mostrarPrecio ? "Visible" : "Oculto"}
                    </button>
                  </div>
                </th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-slate-700">
                  Estacionamientos
                </th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-slate-700">
                  Fotos
                </th>
                <th className="text-left px-4 py-2 text-sm font-semibold text-slate-700">
                  <div className="flex flex-col gap-1">
                    <span>Estado</span>
                    <select
                      value={columnFilters["estado"] ?? ""}
                      onChange={(e) => setColumnFilter("estado", e.target.value)}
                      className="text-xs py-1.5 px-2 rounded border border-slate-200 bg-white"
                    >
                      <option value="">Todos</option>
                      {Array.from(uniqueValues["estado"] || []).sort().map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                </th>
                <th className="text-right px-4 py-3 text-sm font-semibold text-slate-700">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((d) => (
                <tr key={d._id} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-800">{d.name}</td>
                  <td className="px-4 py-3 text-slate-600">{d.torre}</td>
                  <td className="px-4 py-3 text-slate-600 text-sm">
                    {formatPrecio(d.precio)} / noche
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-sm">
                    {formatEstacionamientos(getEstacionamientos(d.name))}
                    {getEstacionamientos(d.name).length > 0 && (
                      <span className="block text-xs text-slate-500 mt-0.5">
                        ${formatPrecioCLP(COSTO_ESTACIONAMIENTO_DIARIO)}/día
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-slate-600">
                      {d.imagenes?.length || 0} fotos
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        d.disponible ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {d.disponible ? "Disponible" : "No disponible"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="relative flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/departamentos/${d._id}/editar`}
                        className="flex items-center gap-2 px-3 py-2 bg-tita-primary text-white rounded-lg hover:bg-tita-primary/90 text-sm font-medium"
                      >
                        <Pencil className="w-4 h-4" />
                        Editar
                      </Link>
                      <div className="relative">
                        <button
                          onClick={() => setOpenMenu(openMenu === d._id ? null : d._id)}
                          className="p-2 rounded-lg hover:bg-slate-200 text-slate-600"
                          title="Más opciones"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                        {openMenu === d._id && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setOpenMenu(null)}
                            />
                            <div className="absolute right-0 top-full mt-1 py-1 bg-white rounded-lg shadow-lg border border-slate-200 z-20 min-w-[180px]">
                              <Link
                                href={`/admin/departamentos/${d._id}/layout`}
                                className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                                onClick={() => setOpenMenu(null)}
                              >
                                <Layout className="w-4 h-4" />
                                Editor de layout
                              </Link>
                              <Link
                                href={`/departamentos/${d.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                                onClick={() => setOpenMenu(null)}
                              >
                                <ExternalLink className="w-4 h-4" />
                                Ver página pública
                              </Link>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
          </>
        )}

        {departamentos.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-slate-500 mb-4">
              No hay departamentos. Inicializa los 5 departamentos fijos para comenzar a editarlos.
            </p>
            <button
              onClick={handleInicializar}
              disabled={seeding}
              className="inline-flex items-center gap-2 px-4 py-2 bg-tita-primary text-white rounded-lg hover:bg-tita-primary/90 disabled:opacity-50"
            >
              {seeding ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Building2 className="w-4 h-4" />
              )}
              {seeding ? "Inicializando..." : "Inicializar departamentos"}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
