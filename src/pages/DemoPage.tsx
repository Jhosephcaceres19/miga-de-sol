import { DemoForm } from '../features/auth/components/DemoForm'
import type { DemoFormData } from '../type'

interface DemoPageProps {
  userEmail?: string
  onSubmit: (data: DemoFormData) => Promise<void>
  onBack: () => void
  loading: boolean
}

export function DemoPage({
  userEmail,
  onSubmit,
  onBack,
  loading,
}: DemoPageProps) {
  return (
    <DemoForm
      userEmail={userEmail}
      onSubmit={onSubmit}
      onBack={onBack}
      loading={loading}
    />
  )
}