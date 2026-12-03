import {
  CakeSlice,
  LayoutDashboard,
  LogOut,
  UserRound,
} from 'lucide-react'

export type DashboardSection = 'inicio' | 'usuario'

interface SidebarProps {
  activeSection: DashboardSection
  onChangeSection: (section: DashboardSection) => void
  onLogout: () => void
  userName: string
  avatarUrl: string | null
}

export function Sidebar({
  activeSection,
  onChangeSection,
  onLogout,
  userName,
  avatarUrl,
}: SidebarProps) {
  const menuItems = [
    {
      id: 'inicio' as const,
      label: 'Inicio',
      icon: LayoutDashboard,
    },
    {
      id: 'usuario' as const,
      label: 'Usuario',
      icon: UserRound,
    },
  ]

  return (
    <aside className="flex w-full flex-col border-r border-[#EEE3D9] bg-white md:min-h-screen md:w-64">
      <div className="flex items-center gap-3 border-b border-[#F0E7DF] px-6 py-6">
        <div className="rounded-xl bg-[#F7E9DA] p-3 text-[#8B4D35]">
          <CakeSlice size={25} />
        </div>

        <div>
          <h1 className="font-serif text-xl font-bold text-[#563629]">
            Miga de Sol
          </h1>
          <p className="text-xs text-[#A58C7B]">
            Panel administrativo
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 px-6 py-6">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="Foto de perfil"
            className="h-11 w-11 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2E3D5] font-bold text-[#8B4D35]">
            {userName.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#563629]">
            {userName}
          </p>
          <p className="text-xs text-[#A58C7B]">Usuario conectado</p>
        </div>
      </div>

      <nav className="flex flex-row gap-2 px-4 pb-4 md:flex-col md:py-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const active = activeSection === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeSection(item.id)}
              className={`flex flex-1 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition md:flex-none ${
                active
                  ? 'bg-[#F7E9DA] text-[#8B4D35]'
                  : 'text-[#947C6D] hover:bg-[#FBF6F0]'
              }`}
            >
              <Icon size={19} />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto border-t border-[#F0E7DF] p-4">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#A15B48] transition hover:bg-red-50"
        >
          <LogOut size={19} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}