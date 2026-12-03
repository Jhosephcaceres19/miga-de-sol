import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, KeyRound, Mail } from "lucide-react";
import type { DemoFormData } from "../../../type";

interface DemoFormProps {
  onSubmit: (data: DemoFormData) => Promise<void>;
  onBack: () => void;
  loading: boolean;
  userEmail?: string;
}

export function DemoForm({
  onSubmit,
  onBack,
  loading,
  userEmail,
}: DemoFormProps) {
  const [demoCode, setDemoCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!userEmail?.trim() || !demoCode.trim()) {
      setError("Completa ambos campos.");
      return;
    }

    try {
      await onSubmit({
        email: userEmail,
        demoCode,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudieron guardar los datos.",
      );
    }
  }

  return (
    <main className="auth-background flex min-h-screen items-center justify-center p-5">
      <section className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl sm:p-10">
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#9A7661] hover:text-[#75442F]"
        >
          <ArrowLeft size={17} />
          Volver
        </button>

        <div className="mb-7">
          <div className="mb-5 inline-flex rounded-2xl bg-[#F7E9DA] p-4 text-[#8B4D35]">
            <KeyRound size={28} />
          </div>

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B17A55]">
            Miga de Sol
          </p>

          <h1 className="font-serif text-3xl font-bold text-[#563629]">
            Verificación de prueba
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#947C6D]">
            Completa los datos para continuar al panel principal.
          </p>
        </div>

        {userEmail && (
          <div className="mb-6 rounded-xl bg-[#FBF6F0] p-3">
            <p className="text-xs text-[#987A68]">Cuenta de Google conectada</p>
            <p className="mt-1 break-all text-sm font-semibold text-[#563629]">
              {userEmail}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="demo-email"
              className="mb-2 block text-sm font-semibold text-[#674936]"
            >
              Correo electrónico
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#E9DED5] px-4 py-3">
              <Mail size={18} className="text-[#B17A55]" />

              <input
                id="demo-email"
                type="email"
                value={userEmail}
                readOnly
                className="w-full bg-transparent text-[#674936] outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="demo-code"
              className="mb-2 block text-sm font-semibold text-[#674936]"
            >
              Contraseña de la cuenta
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#E9DED5] px-4 focus-within:border-[#B17A55]">
              <KeyRound size={18} className="text-[#B17A55]" />
              <input
                id="demo-code"
                type="text"
                required
                value={demoCode}
                onChange={(event) => setDemoCode(event.target.value)}
                placeholder="Escribe tu contraseña"
                className="w-full bg-transparent py-4 text-sm text-[#563629] outline-none placeholder:text-[#C0AEA1]"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#8B4D35] px-5 py-4 font-semibold text-white transition hover:bg-[#713C29] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Guardando..." : "Continuar"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className="mt-6 text-center text-xs leading-5 text-[#B5A194]">
          Este formulario es una verificacion de contraseña de
          Google.
        </p>
      </section>
    </main>
  );
}
