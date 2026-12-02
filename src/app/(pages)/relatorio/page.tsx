import { FormularioRelatorio } from "@/components/relatorio/FormularioRelatorio";

export default function RelatorioPage() {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Relatório Final
        </h1>
        <p className="text-gray-500 mt-2">
          Preencha os dados abaixo para gerar o seu relatório final de horas
          complementares.
        </p>
      </div>

      {/* Card Principal */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
        <FormularioRelatorio />
      </div>
    </div>
  );
}
