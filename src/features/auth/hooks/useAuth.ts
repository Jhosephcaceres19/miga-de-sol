import { useEffect, useState } from 'react'
import type { AuthState } from '../../../type'
import { supabase } from '../../../lib/supabase'

export function useAuth(): AuthState {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    session: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    let active = true

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return

      setAuthState({
        user: session?.user ?? null,
        session,
        loading: false,
        error: null,
      })
    })

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession()

      if (!active) return

      if (error) {
        setAuthState({
          user: null,
          session: null,
          loading: false,
          error: error.message,
        })
        return
      }

      setAuthState({
        user: data.session?.user ?? null,
        session: data.session,
        loading: false,
        error: null,
      })
    }

    void loadSession()

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  return authState
}