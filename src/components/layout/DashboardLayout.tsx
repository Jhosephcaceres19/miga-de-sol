import type { ReactNode } from 'react'
import {
  Sidebar,
  type DashboardSection,
} from './Sidebar'

interface DashboardLayoutProps {
  children: ReactNode
  activeSection: DashboardSection
  onChangeSection: (section: DashboardSection) => void
  onLogout: () => void
  userName: string
  avatarUrl: string | null
}

export function DashboardLayout({
  children,
  activeSection,
  onChangeSection,
  onLogout,
  userName,
  avatarUrl,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FBF7F2] md:flex">
      <Sidebar
        activeSection={activeSection}
        onChangeSection={onChangeSection}
        onLogout={onLogout}
        userName={userName}
        avatarUrl={avatarUrl}
      />

      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
        {children}
      </main>
    </div>
  )
}