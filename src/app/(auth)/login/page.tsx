"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Lógica de Login Mockado
    if (email === "estudante@escola.com") {
      localStorage.setItem("chronos_role", "student");
      router.push("/");
    } else if (email === "coordenador@escola.com") {
      localStorage.setItem("chronos_role", "coordinator");
      router.push("/coordenador");
    } else {
      setError(
        "E-mail ou senha inválidos. Tente estudante@escola.com ou coordenador@escola.com",
      );
    }
  };

  const inputBaseClass =
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-gray-400 text-sm";

  return (
    <div className="flex w-full min-h-screen">
      {/* Lado Esquerdo - Branding */}
      <div className="hidden lg:flex w-1/2 bg-primary relative overflow-hidden flex-col items-center justify-center text-white p-12">
        {/* Efeito de fundo */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-white/10 rounded-3xl backdrop-blur-sm flex items-center justify-center mb-8 border border-white/20 shadow-2xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-2 tracking-tight">Chronos</h1>
          <p className="text-primary-light text-lg">
            Gestão de Horas Complementares
          </p>
        </div>
      </div>

      {/* Lado Direito - Formulário */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-800">
              Acesse sua conta
            </h2>
            <p className="text-gray-500 mt-2">
              Insira suas credenciais para continuar.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 mt-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                E-mail institucional
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputBaseClass}
                placeholder="exemplo@escola.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputBaseClass}
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full py-3 text-base shadow-md shadow-primary/20"
            >
              Entrar no Sistema
            </Button>
          </form>

          <div className="bg-slate-50 p-4 rounded-xl border border-gray-200 mt-8">
            <p className="text-xs text-center text-gray-500">
              <strong>Ambiente de Teste:</strong>
              <br />
              Estudante: estudante@escola.com
              <br />
              Coordenador: coordenador@escola.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
