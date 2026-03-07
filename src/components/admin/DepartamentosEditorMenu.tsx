"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Pencil, Building2, Loader2 } from "lucide-react"

interface Departamento {
  _id: string
  name: string
  slug: string
  torre: string
  precio: number
  imagenes: { url: string }[]
}

export function DepartamentosEditorMenu() {
  const [departamentos, setDepartamentos] = useState<Departamento[]>([])
  const [loading, setLoading] = useState(true)
  const [seeding, setSeeding] = useState(false)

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
      if (data.success) {
        fetchDepartamentos()
      }
    } catch (e) {
      console.error(e)
    }
    setSeeding(false)
  }

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-slate-500 py-6 text-lg">
        <Loader2 className="w-6 h-6 animate-spin" />
        Cargando departamentos...
      </div>
    )
  }

  const needsSeed = departamentos.length === 0

  return (
    <div className="mt-10">
      <h2 className="font-display text-xl md:text-2xl font-semibold text-slate-800 mb-3">
        Editar departamentos
      </h2>
      <p className="text-slate-600 text-base md:text-lg mb-6">
        Toca <strong>Editar</strong> en un departamento para cambiar su texto, fotos y más.
      </p>

      {needsSeed && (
        <div className="mb-6 p-5 bg-amber-50 border-2 border-amber-200 rounded-xl">
          <p className="text-amber-800 text-base mb-4">
            No hay departamentos. Inicializa los 5 fijos o crea uno nuevo desde el menú Departamentos.
          </p>
          <button
            onClick={handleInicializar}
            disabled={seeding}
            className="px-6 py-4 bg-amber-600 text-white rounded-xl hover:bg-amber-700 disabled:opacity-50 flex items-center gap-3 text-base font-semibold min-h-[52px]"
          >
            {seeding ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <Building2 className="w-6 h-6" />
            )}
            {seeding ? "Inicializando..." : "Inicializar los 5 departamentos"}
          </button>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {departamentos.map((dept) => (
          <div
            key={dept._id}
            className="rounded-xl border-2 p-5 transition-all bg-white border-slate-200 hover:border-tita-primary hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-800 text-lg">{dept.name}</h3>
                <p className="text-slate-500 text-base mt-1">{dept.torre}</p>
                <p className="text-slate-400 text-base mt-1">
                  {dept.imagenes?.length || 0} fotos
                </p>
              </div>
              <Link
                href={`/admin/departamentos/${dept._id}/editar`}
                className="flex items-center gap-2 px-4 py-3 bg-tita-primary text-white rounded-xl hover:bg-tita-primary/90 text-base font-semibold shrink-0 min-h-[48px]"
              >
                <Pencil className="w-5 h-5" />
                Editar
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
