import { LoginScreen } from '../features/auth/components/LoginScreen'

interface LoginPageProps {
  onLogin: () => void
}

export function LoginPage({ onLogin }: LoginPageProps) {
  return <LoginScreen onLogin={onLogin} />
}