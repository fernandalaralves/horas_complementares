import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 p-4 relative overflow-hidden">
      {/* Detalhes visuais de fundo */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-light/40 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Card Principal */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 max-w-lg w-full text-center relative z-10">
        {/* Ícone de Ampulheta/Relógio quebrado */}
        <div className="w-20 h-20 bg-primary-light rounded-2xl flex items-center justify-center text-primary mx-auto mb-6 shadow-inner">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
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

        <h1 className="text-7xl font-extrabold text-primary mb-2 tracking-tighter">
          404
        </h1>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          Tempo esgotado!
        </h2>
        <p className="text-gray-500 mb-8 text-base">
          Parece que a página que você está procurando não existe, foi removida
          ou viajou para outra linha do tempo.
        </p>

        {/* Botão de Ação */}
        <Link href="/" passHref>
          <Button className="w-full py-3 shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-2"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Voltar para o Início
          </Button>
        </Link>
      </div>
    </div>
  );
}
