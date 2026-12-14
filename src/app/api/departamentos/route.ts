import { NextResponse } from "next/server"
import { getDb } from "@/lib/db"
import { SITIO_PAUSADO } from "@/lib/sitio-pausado"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const db = await getDb()
    const departamentos = await db
      .collection("departamentos")
      .find({})
      .sort({ name: 1 })
      .toArray()

    const serialized = departamentos.map((d) => {
      const item: Record<string, unknown> = {
        ...d,
        _id: d._id.toString(),
      }
      if (SITIO_PAUSADO) delete item.precio
      return item
    })

    return NextResponse.json(serialized)
  } catch (error) {
    console.error("Error al obtener departamentos:", error)
    return NextResponse.json(
      { error: "Error al cargar departamentos" },
      { status: 500 }
    )
  }
}
