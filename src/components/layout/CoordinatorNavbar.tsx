"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function CoordinatorNavbar() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { name: "Fila de Pendentes", href: "/coordenador" },
    { name: "Histórico", href: "/coordenador/historico" },
    { name: "Alunos", href: "/coordenador/alunos" },
  ];

  const handleLogout = () => {
    router.push("/login");
  };

  return (
    <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/coordenador" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white shadow-sm group-hover:bg-white/20 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 22h14" />
              <path d="M5 2h14" />
              <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
              <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl text-white leading-tight tracking-tight">
              Chronos
            </span>
            <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
              Painel do Coordenador
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 h-full">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-semibold h-full flex items-center border-b-2 transition-all ${isActive ? "text-primary-light border-primary-light" : "text-slate-400 border-transparent hover:text-white hover:border-slate-400"}`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white leading-tight">
              Johnny Crisostomo
            </p>
            <p className="text-xs text-slate-400">Coordenação</p>
          </div>
          <div className="w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center text-white font-bold border border-slate-600">
            JC
          </div>
          <button
            onClick={handleLogout}
            className="ml-2 p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded-lg transition-colors"
            title="Sair"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
