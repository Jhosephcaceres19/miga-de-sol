import { useState } from 'react'
import { ArrowRight, CakeSlice, ShieldCheck } from 'lucide-react'
import { GoogleMark } from './GoogleMark'
import { signInWithGoogle } from '../service/authService'

interface LoginScreenProps {
  onLogin: () => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleGoogleLogin() {
    try {
      setLoading(true)
      setError(null)

      await signInWithGoogle()
      onLogin()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo iniciar sesión con Google.',
      )
      setLoading(false)
    }
  }

  return (
    <main className="auth-background min-h-screen flex items-center justify-center p-5">
      <section className="w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl md:grid md:grid-cols-2">
        <div className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-[#8B4D35] p-12 text-white md:flex">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D99B61]/30" />
          <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#F4D58D]/20" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="rounded-2xl bg-white/15 p-3">
              <CakeSlice size={28} />
            </div>
            <span className="text-xl font-bold tracking-wide">
              Miga de Sol
            </span>
          </div>

          <div className="relative z-10">
            <span className="mb-5 inline-block rounded-full bg-white/15 px-4 py-2 text-sm">
              Repostería artesanal
            </span>

            <h1 className="font-serif text-5xl font-bold leading-tight">
              Un pequeño
              <br />
              momento de
              <br />
              dulzura.
            </h1>

            <p className="mt-6 max-w-sm leading-7 text-white/80">
              Gestiona tu espacio de repostería y disfruta de una
              experiencia sencilla, cálida y organizada.
            </p>
          </div>

          <p className="relative z-10 text-sm text-white/70">
            Hecho con cariño, pensado para ti.
          </p>
        </div>

        <div className="flex min-h-[620px] flex-col justify-center px-7 py-12 sm:px-12">
          <div className="mb-10 md:hidden">
            <div className="mb-4 inline-flex rounded-2xl bg-[#F7E9DA] p-3 text-[#8B4D35]">
              <CakeSlice size={30} />
            </div>
            <h1 className="font-serif text-3xl font-bold text-[#563629]">
              Miga de Sol
            </h1>
            <p className="text-sm text-[#987A68]">
              Repostería artesanal
            </p>
          </div>

          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#B17A55]">
              Bienvenido
            </p>

            <h2 className="font-serif text-4xl font-bold text-[#563629]">
              Inicia sesión
            </h2>

            <p className="mt-3 leading-7 text-[#947C6D]">
              Accede a tu espacio de trabajo utilizando tu cuenta
              de Google.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#E9DED5] bg-white px-5 py-4 font-semibold text-[#563629] shadow-sm transition hover:border-[#B17A55] hover:bg-[#FFFAF5] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <GoogleMark />
            {loading ? 'Conectando con Google...' : 'Continuar con Google'}
            {!loading && <ArrowRight size={18} className="ml-auto" />}
          </button>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="mt-8 flex items-start gap-3 rounded-xl bg-[#FBF6F0] p-4">
            <ShieldCheck className="mt-0.5 shrink-0 text-[#A66A45]" size={20} />
            <p className="text-xs leading-5 text-[#947C6D]">
              Tu identidad se verifica mediante Google y la sesión
              se administra de forma segura con Supabase.
            </p>
          </div>

          <p className="mt-10 text-center text-xs text-[#B5A194]">
            © 2026 Miga de Sol. Todos los derechos reservados.
          </p>
        </div>
      </section>
    </main>
  )
}