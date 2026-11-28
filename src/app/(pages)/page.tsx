import Link from "next/link";
import { Button } from "@/components/ui/Button";

// Mockup de dados (Simulando o limite de 20h por semestre = 100h totais)
const semestresMock = [
  { id: "S1", horasConcluidas: 10, horasTotais: 20 },
  { id: "S2", horasConcluidas: 20, horasTotais: 20 },
  { id: "S3", horasConcluidas: 0, horasTotais: 20 },
  { id: "S4", horasConcluidas: 0, horasTotais: 20 },
  { id: "S5", horasConcluidas: 0, horasTotais: 20 },
];

export default function DashboardHoras() {
  const horasAtuais = 30; // Soma dos semestres acima
  const horasTotais = 100;
  const progresso = (horasAtuais / horasTotais) * 100;

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      {/* Header da Página */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-3">
          <span className="p-2 bg-primary-light rounded-lg text-primary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </span>
          Horas Complementares
        </h1>
        <p className="text-gray-500 mt-2">
          Acompanhe seu progresso e envie seus certificados por semestre.
        </p>
      </div>

      {/* Card de Progresso Geral (Destaque) */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 mb-8 relative overflow-hidden">
        {/* Detalhe visual no fundo do card */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-light/30 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10">
          <div className="flex-1 w-full">
            <div className="flex justify-between items-end mb-3">
              <h2 className="text-lg font-semibold text-slate-700">
                Progresso Geral
              </h2>
              <div className="text-2xl font-bold text-primary">
                {horasAtuais}h{" "}
                <span className="text-sm text-gray-400 font-normal">
                  / {horasTotais}h
                </span>
              </div>
            </div>

            {/* Barra de Progresso Moderna */}
            <div className="w-full h-5 bg-gray-100 rounded-full overflow-hidden border border-gray-200 shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary-hover rounded-full transition-all duration-1000 ease-out relative"
                style={{ width: `${progresso}%` }}
              >
                <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/20 w-full animate-pulse" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Faltam{" "}
              <strong className="text-primary">
                {horasTotais - horasAtuais} horas
              </strong>{" "}
              para concluir.
            </p>
          </div>

          <div className="flex-shrink-0 w-full md:w-auto">
            <Link href="/relatorio" passHref>
              <Button className="w-full md:w-auto px-6 py-3 shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 transition-all">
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
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                Gerar Relatório Final
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Grid de Semestres */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">Seus Semestres</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          Total: 5 semestres
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {semestresMock.map((semestre) => (
          <div
            key={semestre.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col hover:shadow-md transition-shadow"
          >
            {/* Header do Card do Semestre */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">
                {semestre.id}
              </h3>
              <span
                className={`px-2.5 py-1 rounded-md text-xs font-bold ${semestre.horasConcluidas >= semestre.horasTotais ? "bg-green-100 text-green-700" : "bg-primary-light text-primary"}`}
              >
                {semestre.horasConcluidas} / {semestre.horasTotais}h
              </span>
            </div>

            {/* Barra de progresso individual do semestre */}
            <div className="w-full h-2 bg-gray-100 rounded-full mb-5 overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{
                  width: `${(semestre.horasConcluidas / semestre.horasTotais) * 100}%`,
                }}
              />
            </div>

            {/* Slots de Certificados */}
            <div className="flex-grow flex flex-wrap gap-2 mb-4">
              {semestre.horasConcluidas > 0 ? (
                // Mock de um certificado preenchido (apenas 1 para exemplo visual)
                <div className="w-14 h-14 bg-primary-light rounded-lg border border-primary/20 flex flex-col items-center justify-center text-primary cursor-pointer hover:bg-primary/20 transition-colors">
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
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <span className="text-[9px] font-bold mt-1">PDF</span>
                </div>
              ) : null}

              {/* Slots vazios (Tracejados) */}
              {Array.from({ length: semestre.horasConcluidas > 0 ? 1 : 2 }).map(
                (_, index) => (
                  <div
                    key={index}
                    className="w-14 h-14 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center"
                  />
                ),
              )}
            </div>

            {/* Botão Adicionar */}
            <Link
              href="/meus-semestres"
              className="w-full py-2 rounded-lg bg-gray-50 text-slate-600 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary-light hover:text-primary transition-colors border border-gray-200"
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
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Anexar Certificado
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
