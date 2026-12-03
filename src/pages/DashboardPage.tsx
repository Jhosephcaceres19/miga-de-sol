import { useState } from 'react'
import type { User } from '@supabase/supabase-js'
import {
  DashboardLayout,
} from '../components/layout/DashboardLayout'
import type { DashboardSection } from '../components/layout/Sidebar'
import { DashboardHome } from '../features/dashboard/pages/DashboardHome'
import { UserProfile } from '../features/profile/components/UserProfile'

interface DashboardPageProps {
  user: User
  onLogout: () => void
}

export function DashboardPage({
  user,
  onLogout,
}: DashboardPageProps) {
  const [activeSection, setActiveSection] =
    useState<DashboardSection>('inicio')

  const metadata = user.user_metadata ?? {}

  const userName =
    (typeof metadata.full_name === 'string' && metadata.full_name) ||
    (typeof metadata.name === 'string' && metadata.name) ||
    user.email ||
    'Usuario'

  const avatarUrl =
    (typeof metadata.avatar_url === 'string' && metadata.avatar_url) ||
    (typeof metadata.picture === 'string' && metadata.picture) ||
    null

  return (
    <DashboardLayout
      activeSection={activeSection}
      onChangeSection={setActiveSection}
      onLogout={onLogout}
      userName={userName}
      avatarUrl={avatarUrl}
    >
      {activeSection === 'inicio' ? (
        <DashboardHome
          userName={userName}
          avatarUrl={avatarUrl}
        />
      ) : (
        <UserProfile user={user} />
      )}
    </DashboardLayout>
  )
}