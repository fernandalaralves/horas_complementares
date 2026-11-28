import { Button } from "@/components/ui/Button";

// Mockup de dados (Depois conectaremos ao Backend)
const semestresMock = [
  { id: "S1", horasConcluidas: 0, horasTotais: 20, slotsPreenchidos: 0 },
  { id: "S2", horasConcluidas: 0, horasTotais: 20, slotsPreenchidos: 0 },
  { id: "S3", horasConcluidas: 0, horasTotais: 20, slotsPreenchidos: 0 },
  { id: "S4", horasConcluidas: 0, horasTotais: 20, slotsPreenchidos: 0 },
  { id: "S5", horasConcluidas: 0, horasTotais: 20, slotsPreenchidos: 0 },
];

export default function DashboardHoras() {
  const horasAtuais = 40;
  const horasTotais = 100;
  const progresso = (horasAtuais / horasTotais) * 100;

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8">
      {/* Header do Sistema */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center text-primary">
            {/* Ícone de Relógio (Placeholder) */}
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
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-primary">
            Sistema de horas complementares
          </h1>
        </div>

        {/* Barra de Progresso Geral */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progresso}%` }}
            />
          </div>
          <span className="font-semibold text-gray-700 whitespace-nowrap">
            {horasAtuais}h de {horasTotais}h
          </span>
        </div>

        {/* Header Semestres */}
        <div className="flex items-center gap-3 mb-8">
          <svg
            className="text-primary"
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
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
          <h2 className="text-xl font-bold text-primary">
            Certificados por semestre
          </h2>
        </div>

        {/* Lista de Semestres */}
        <div className="space-y-8">
          {semestresMock.map((semestre) => (
            <div key={semestre.id} className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-800">
                  {semestre.id}
                </h3>
                <span className="bg-primary-light text-primary px-3 py-1 rounded-full text-sm font-semibold">
                  {semestre.horasConcluidas} / {semestre.horasTotais}h
                </span>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                {/* Slots de Certificados Vazios (Tracejados) */}
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="w-24 h-24 rounded-xl border-2 border-dashed border-primary-light bg-primary-light/30 flex items-center justify-center"
                  />
                ))}

                {/* Botão Adicionar Certificado */}
                <a
                  href="/meus-semestres"
                  className="w-24 h-24 rounded-xl bg-primary-light flex flex-col items-center justify-center gap-2 text-primary hover:bg-primary/20 transition-colors cursor-pointer"
                >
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
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span className="text-[10px] font-semibold text-center leading-tight">
                    Adicionar
                    <br />
                    certificado
                  </span>
                </a>

                {/* Seta (Se houver mais de 5 itens) */}
                <button className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center hover:bg-primary/20 ml-2">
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
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Botão Criar Relatório */}
        <div className="mt-12 flex justify-center">
          <Button
            onClick={() => (window.location.href = "/relatorio")}
            className="px-8 py-3"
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
              <path d="M3 3v18h18" />
              <path d="M18 17V9" />
              <path d="M13 17V5" />
              <path d="M8 17v-3" />
            </svg>
            Criar relatório
          </Button>
        </div>
      </div>
    </div>
  );
}
