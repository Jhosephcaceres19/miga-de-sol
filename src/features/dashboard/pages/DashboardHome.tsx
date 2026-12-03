import {
  CakeSlice,
  Heart,
  Sparkles,
  Sun,
} from 'lucide-react'

interface DashboardHomeProps {
  userName: string
  avatarUrl: string | null
}

export function DashboardHome({
  userName,
  avatarUrl,
}: DashboardHomeProps) {
  const firstName = userName.split(' ')[0] || 'Usuario'

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#B17A55]">
            Jueves, 3 de diciembre de 2026
          </p>

          <h2 className="mt-2 font-serif text-3xl font-bold text-[#563629] sm:text-4xl">
            ¡Hola, {firstName}!
          </h2>

          <p className="mt-2 text-sm text-[#987A68]">
            Bienvenido a tu espacio de Miga de Sol.
          </p>
        </div>

        {avatarUrl && (
          <img
            src={avatarUrl}
            alt="Foto de perfil"
            className="h-14 w-14 rounded-full border-4 border-white object-cover shadow-sm"
          />
        )}
      </header>

      <section className="relative overflow-hidden rounded-[2rem] bg-[#8B4D35] p-7 text-white shadow-lg sm:p-10">
        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#E7B77F]/20" />
        <div className="absolute -bottom-24 right-40 h-52 w-52 rounded-full bg-[#F4D58D]/10" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold">
            <Sun size={16} />
            Un nuevo día lleno de posibilidades
          </div>

          <h3 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Cada detalle tiene
            <br />
            su toque especial.
          </h3>

          <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
            Organiza tu espacio, administra tu cuenta y sigue
            construyendo algo delicioso con Miga de Sol.
          </p>
        </div>

        <CakeSlice
          size={110}
          className="absolute bottom-5 right-8 hidden rotate-12 text-white/20 sm:block"
        />
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-[#EFE4DA] bg-white p-6 shadow-sm">
          <div className="mb-5 inline-flex rounded-xl bg-[#F7E9DA] p-3 text-[#8B4D35]">
            <CakeSlice size={23} />
          </div>

          <h4 className="font-serif text-xl font-bold text-[#563629]">
            Repostería
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#987A68]">
            Un espacio pensado para organizar tu negocio.
          </p>
        </article>

        <article className="rounded-2xl border border-[#EFE4DA] bg-white p-6 shadow-sm">
          <div className="mb-5 inline-flex rounded-xl bg-[#F8EED2] p-3 text-[#A17B28]">
            <Sparkles size={23} />
          </div>

          <h4 className="font-serif text-xl font-bold text-[#563629]">
            Experiencia
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#987A68]">
            Una interfaz sencilla para trabajar cómodamente.
          </p>
        </article>

        <article className="rounded-2xl border border-[#EFE4DA] bg-white p-6 shadow-sm">
          <div className="mb-5 inline-flex rounded-xl bg-[#F8E6E1] p-3 text-[#B46A55]">
            <Heart size={23} />
          </div>

          <h4 className="font-serif text-xl font-bold text-[#563629]">
            Hecho con cariño
          </h4>

          <p className="mt-2 text-sm leading-6 text-[#987A68]">
            Cada detalle forma parte de Miga de Sol.
          </p>
        </article>
      </section>
    </div>
  )
}