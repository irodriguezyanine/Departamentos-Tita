"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import {
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  LogOut,
  Home,
  Menu,
  X,
  ParkingCircle,
} from "lucide-react"
import { useState } from "react"
import { clsx } from "clsx"

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/departamentos", label: "Departamentos", icon: Building2 },
  { href: "/admin/estacionamientos", label: "Estacionamientos", icon: ParkingCircle },
  { href: "/admin/cotizaciones", label: "Cotizaciones", icon: FileText },
  { href: "/admin/clientes", label: "Clientes", icon: Users },
]

export function AdminNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <nav className="admin-accessible fixed top-0 left-0 right-0 z-50 bg-white border-b-2 border-slate-200 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between min-h-[64px] py-2">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-3 rounded-xl hover:bg-slate-100 min-w-[48px] min-h-[48px] flex items-center justify-center"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
            >
              {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
            <Link
              href="/"
              className="font-display font-semibold text-tita-primary hover:text-tita-verde transition-colors text-lg md:text-xl"
              title="Volver al inicio"
            >
              Arriendos Puerto Pacífico
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-2 px-5 py-3 rounded-xl text-base font-semibold transition-colors",
                  pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))
                    ? "text-tita-primary bg-tita-sand/50"
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="p-3 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-700 min-w-[48px] min-h-[48px] flex items-center justify-center"
              title="Ver sitio web"
              aria-label="Ver sitio web"
            >
              <Home className="w-6 h-6" />
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="flex items-center gap-2 px-4 py-3 rounded-xl text-base font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 min-h-[48px]"
            >
              <LogOut className="w-5 h-5" />
              Salir
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden py-4 border-t-2 border-slate-200 space-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-5 py-4 rounded-xl text-lg font-semibold min-h-[56px]",
                  pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))
                    ? "text-tita-primary bg-tita-sand/50"
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <item.icon className="w-6 h-6" />
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
