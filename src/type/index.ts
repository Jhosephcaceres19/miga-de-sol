import type { Session, User } from '@supabase/supabase-js'

export interface AuthState {
  user: User | null
  session: Session | null
  loading: boolean
  error: string | null
}

export interface DemoFormData {
  email: string
  demoCode: string
}

export interface GoogleProfile {
  id: string
  googleId: string | null
  email: string
  fullName: string | null
  avatarUrl: string | null
  locale: string | null
}

export type AppScreen = 'login' | 'demo' | 'dashboard'