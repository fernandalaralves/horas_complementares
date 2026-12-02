import { FormularioCertificado } from "@/components/FormularioCertificado";

export default function AnexarCertificadoPage() {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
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
