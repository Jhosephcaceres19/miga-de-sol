import {
  CalendarDays,
  Mail,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import type { User } from '@supabase/supabase-js'

interface UserProfileProps {
  user: User
}

export function UserProfile({ user }: UserProfileProps) {
  const metadata = user.user_metadata ?? {}

  const fullName =
    (typeof metadata.full_name === 'string' && metadata.full_name) ||
    (typeof metadata.name === 'string' && metadata.name) ||
    'Usuario de Google'

  const avatarUrl =
    (typeof metadata.avatar_url === 'string' && metadata.avatar_url) ||
    (typeof metadata.picture === 'string' && metadata.picture) ||
    null

  const provider =
    user.app_metadata?.provider ?? 'No identificado'

  const createdAt = new Date(user.created_at).toLocaleDateString(
    'es-BO',
    {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    },
  )

  const fields = [
    {
      label: 'Nombre completo',
      value: fullName,
      icon: UserRound,
    },
    {
      label: 'Correo electrónico',
      value: user.email ?? 'No disponible',
      icon: Mail,
    },
    {
      label: 'Proveedor de autenticación',
      value: String(provider),
      icon: ShieldCheck,
    },
    {
      label: 'Fecha de registro',
      value: createdAt,
      icon: CalendarDays,
    },
  ]

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-8">
        <p className="text-sm font-medium text-[#B17A55]">
          Administración de cuenta
        </p>

        <h2 className="mt-2 font-serif text-3xl font-bold text-[#563629]">
          Mi usuario
        </h2>

        <p className="mt-2 text-sm text-[#987A68]">
          Información de tu cuenta conectada con Google.
        </p>
      </header>

      <section className="overflow-hidden rounded-[2rem] border border-[#EFE4DA] bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-[#8B4D35] to-[#C28A5D]" />

        <div className="px-6 pb-8 sm:px-9">
          <div className="-mt-14 mb-6 flex flex-wrap items-end gap-5">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Foto de perfil de Google"
                className="h-28 w-28 rounded-3xl border-4 border-white object-cover shadow-md"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-white bg-[#F2E3D5] text-[#8B4D35] shadow-md">
                <UserRound size={42} />
              </div>
            )}

            <div className="pb-2">
              <h3 className="font-serif text-2xl font-bold text-[#563629]">
                {fullName}
              </h3>
              <p className="mt-1 text-sm text-[#987A68]">
                Cuenta personal
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => {
              const Icon = field.icon

              return (
                <article
                  key={field.label}
                  className="rounded-2xl bg-[#FBF7F2] p-5"
                >
                  <div className="mb-3 flex items-center gap-2 text-[#A66A45]">
                    <Icon size={18} />
                    <span className="text-xs font-semibold uppercase tracking-wide">
                      {field.label}
                    </span>
                  </div>

                  <p className="break-all text-sm font-semibold text-[#563629]">
                    {field.value}
                  </p>
                </article>
              )
            })}
          </div>

          <div className="mt-6 rounded-xl border border-[#E8E0D7] p-4">
            <p className="text-xs font-semibold text-[#987A68]">
              Identificador de usuario de Supabase
            </p>
            <p className="mt-2 break-all font-mono text-xs text-[#563629]">
              {user.id}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}