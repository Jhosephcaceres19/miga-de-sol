import { useEffect, useState } from 'react'
import { useAuth } from './features/auth/hooks/useAuth'
import { LoginPage } from './pages/LoginPage'
import { DemoPage } from './pages/DemoPage'
import { DashboardPage } from './pages/DashboardPage'
import { LoadingScreen } from './components/ui/LoadingScreen'

import { hasCompletedLoginTest ,saveLoginTest } from './features/auth/service/loginTestService'



import { signOut } from './features/auth/service/authService'
import type { DemoFormData } from './type'

type Screen = 'demo' | 'dashboard'

function App() {
  const { user, loading, error } = useAuth()

  const [screen, setScreen] = useState<Screen>('demo')
  const [checkingTest, setCheckingTest] =  useState(true)
  const [saving, setSaving] = useState(false)
  const [appError, setAppError] = useState<string | null>(null)

  useEffect(() => {
  let active = true

  async function checkUserTest() {
    if (!user) {
      setScreen('demo')
      setCheckingTest(false)
      return
    }

    setCheckingTest(true)

    try {
      const completed = await hasCompletedLoginTest(user.id)

      if (active) {
        setScreen(completed ? 'dashboard' : 'demo')
      }
    } catch (err) {
      console.error('Error verificando el formulario:', err)

      if (active) {
        setAppError('No se pudo verificar tu registro de prueba.')
      }
    } finally {
      if (active) {
        setCheckingTest(false)
      }
    }
  }

  void checkUserTest()

  return () => {
    active = false
  }
}, [user])

  async function handleDemoSubmit(data: DemoFormData) {
    if (!user) {
      throw new Error('No existe una sesión autenticada.')
    }

    try {
      setSaving(true)
      setAppError(null)

      await saveLoginTest(user.id, data)

      setScreen('dashboard')
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudieron guardar los datos.'

      setAppError(message)
      throw new Error(message)
    } finally {
      setSaving(false)
    }
  }

  async function handleLogout() {
    try {
      await signOut()
      setScreen('demo')
      setAppError(null)
    } catch (err) {
      setAppError(
        err instanceof Error
          ? err.message
          : 'No se pudo cerrar la sesión.',
      )
    }
  }

  if (loading || checkingTest) {
    return <LoadingScreen />
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FBF7F2] p-6">
        <div className="max-w-md rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="font-serif text-2xl font-bold text-[#563629]">
            Error de autenticación
          </h1>
          <p className="mt-3 break-words text-sm text-red-700">
            {error}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-[#8B4D35] px-5 py-3 text-sm font-semibold text-white"
          >
            Volver a intentar
          </button>
        </div>
      </main>
    )
  }

  if (!user) {
    return (
      <div>
        {appError && (
          <p className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-xl bg-red-50 p-4 text-sm text-red-700 shadow">
            {appError}
          </p>
        )}

        <LoginPage onLogin={() => setAppError(null)} />
      </div>
    )
  }

  if (screen === 'demo') {
    return (
      <div>
        {/* {appError && (
          <p className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-xl bg-red-50 p-4 text-sm text-red-700 shadow">
            {appError}
          </p>
        )} */}

        <DemoPage
          userEmail={user.email}
          onSubmit={handleDemoSubmit}
          onBack={handleLogout}
          loading={saving}
        />
      </div>
    )
  }

  return (
    <DashboardPage
      user={user}
      onLogout={handleLogout}
    />
  )
}

export default App