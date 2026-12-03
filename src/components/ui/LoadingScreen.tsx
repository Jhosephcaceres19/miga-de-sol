import { CakeSlice } from 'lucide-react'

interface LoadingScreenProps {
  message?: string
}

export function LoadingScreen({
  message = 'Preparando tu espacio...',
}: LoadingScreenProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FBF7F2]">
      <div className="mb-5 rounded-2xl bg-[#F2E3D5] p-5 text-[#8B4D35]">
        <CakeSlice size={36} />
      </div>

      <h1 className="font-serif text-2xl font-bold text-[#563629]">
        Miga de Sol
      </h1>

      <div className="my-5 h-1.5 w-48 overflow-hidden rounded-full bg-[#EADFD5]">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-[#A96747]" />
      </div>

      <p className="text-sm text-[#987A68]">{message}</p>
    </main>
  )
}