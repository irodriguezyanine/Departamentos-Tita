"use client"

import { useState, Suspense } from "react"
import { signIn } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"

function LoginForm() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl") || "/admin"

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const result = await signIn("credentials", {
      username: username.trim(),
      password,
      redirect: false,
    })

    setLoading(false)

    if (result?.error) {
      setError("Usuario o contraseña incorrectos")
      return
    }

    router.push(callbackUrl)
    router.refresh()
  }

  return (
    <div className="admin-accessible min-h-screen flex items-center justify-center bg-gradient-to-br from-tita-primary/5 via-white to-tita-ocean/5 px-4 py-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl border-2 border-slate-200 p-8">
          <div className="text-center mb-8">
            <h1 className="font-display text-2xl md:text-3xl font-bold text-tita-primary">
              Administrador
            </h1>
            <p className="text-slate-600 mt-3 text-lg">
              Escribe tu usuario y contraseña para entrar
            </p>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-xl text-base font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-base font-semibold text-slate-700 mb-2">
                Usuario o correo
              </label>
              <input
                type="text"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
                className="w-full px-4 py-4 text-lg rounded-xl border-2 border-slate-300 focus:ring-2 focus:ring-tita-primary focus:border-tita-primary min-h-[52px]"
                placeholder="Tu usuario"
              />
            </div>
            <div>
              <label className="block text-base font-semibold text-slate-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full px-4 py-4 pr-28 text-lg rounded-xl border-2 border-slate-300 focus:ring-2 focus:ring-tita-primary focus:border-tita-primary min-h-[52px]"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 rounded-lg"
                  title={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPassword ? (
                    <>
                      <EyeOff className="w-5 h-5" />
                      Ocultar
                    </>
                  ) : (
                    <>
                      <Eye className="w-5 h-5" />
                      Mostrar
                    </>
                  )}
                </button>
              </div>
              <p className="text-slate-500 mt-2 text-base">
                Tu navegador puede recordar tus datos para la próxima vez.
              </p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 text-lg font-semibold bg-tita-primary text-white rounded-xl hover:bg-tita-primary/90 transition-colors disabled:opacity-50 min-h-[56px]"
            >
              {loading ? "Espera un momento..." : "Entrar"}
            </button>
          </form>

          <div className="mt-8 space-y-3 text-center">
            <Link
              href="/"
              className="block text-base font-medium text-slate-500 hover:text-tita-primary"
            >
              ← Volver al inicio
            </Link>
            <p className="text-slate-500 text-base">
              ¿No puedes entrar?{" "}
              <a
                href="/api/check-admin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tita-primary hover:underline font-medium"
              >
                Ver diagnóstico
              </a>
              {" · "}
              <a
                href="/api/ensure-admin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tita-primary hover:underline font-medium"
              >
                Crear o restablecer usuario
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-tita-primary/5 via-white to-tita-ocean/5">
        <p className="text-slate-500">Cargando...</p>
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}
