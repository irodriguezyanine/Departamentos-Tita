import { AdminNav } from "./AdminNav"

export const dynamic = "force-dynamic"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="admin-accessible min-h-screen bg-slate-50 print:bg-white">
      <AdminNav />
      <div className="pt-20 md:pt-20 print:pt-0 pb-8">{children}</div>
    </div>
  )
}
