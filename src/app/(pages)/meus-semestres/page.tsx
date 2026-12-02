import Link from "next/link";
import { FormularioCertificado } from "@/components/FormularioCertificado";

export default function AnexarCertificadoPage() {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      {/* Breadcrumb / Voltar */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-primary transition-colors gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Voltar para o Dashboard
        </Link>
      </div>

      {/* Header da Página */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Anexar Novo Certificado
        </h1>
        <p className="text-gray-500 mt-2">
          Preencha os dados abaixo para contabilizar suas horas complementares.
        </p>
      </div>

      {/* Card Principal com o Formulário */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
        <FormularioCertificado />
      </div>
    </div>
  );
}
