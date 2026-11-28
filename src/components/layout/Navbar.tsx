import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo e Nome do Sistema */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-sm group-hover:bg-primary-hover transition-colors">
            {/* SVG do Logo: Um 'C' estilizado com ponteiros de relógio */}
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
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl text-slate-800 leading-tight tracking-tight">
              Chronos
            </span>
            <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">
              Horas Complementares
            </span>
          </div>
        </Link>

        {/* Navegação */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-primary border-b-2 border-primary py-5"
          >
            Meu Progresso
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-gray-500 hover:text-primary transition-colors py-5"
          >
            Histórico
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-gray-500 hover:text-primary transition-colors py-5"
          >
            Ajuda
          </Link>
        </nav>

        {/* Perfil do Aluno (Mock) */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-700 leading-tight">
              Fernanda Lara
            </p>
            <p className="text-xs text-gray-500">Matrícula: 2023001234</p>
          </div>
          <div className="w-9 h-9 bg-primary-light rounded-full flex items-center justify-center text-primary font-bold border border-primary/20">
            FL
          </div>
        </div>
      </div>
    </header>
  );
}
