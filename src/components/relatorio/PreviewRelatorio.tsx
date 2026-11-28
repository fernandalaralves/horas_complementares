import { Button } from "@/components/ui/Button";

interface PreviewProps {
  nome: string;
  matricula: string;
  anoInicio: string;
  dataConclusao: string;
  onVoltar: () => void;
}

export function PreviewRelatorio({
  nome,
  matricula,
  anoInicio,
  dataConclusao,
  onVoltar,
}: PreviewProps) {
  // Formatando o período: Ex: 2024.2 – 2025.1 (Mockup simples baseado no ano)
  const periodo = `${anoInicio}.2 – ${dataConclusao}.1`;

  // Data atual formatada
  const dataAtual = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Folha A4 Simulada */}
      <div className="bg-white border border-gray-300 shadow-md rounded-sm p-8 md:p-12 min-h-[700px] flex flex-col relative">
        {/* Header do Documento */}
        <div className="flex justify-between items-start border-b-2 border-primary pb-2 mb-8">
          <div className="flex flex-col items-start">
            {/* Logo IFCE Simulada */}
            <div className="flex items-center gap-2 mb-1">
              <div className="grid grid-cols-2 gap-0.5">
                <div className="w-3 h-3 bg-red-600"></div>
                <div className="w-3 h-3 bg-green-600"></div>
                <div className="w-3 h-3 bg-green-600"></div>
                <div className="w-3 h-3 bg-red-600"></div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-[10px] text-slate-800">
                  INSTITUTO
                </span>
                <span className="font-bold text-[10px] text-slate-800">
                  FEDERAL
                </span>
                <span className="text-[8px] text-slate-600">Ceará</span>
              </div>
            </div>
          </div>
          <div className="text-right text-xs font-semibold text-slate-700">
            <p>Instituto Federal do Ceará</p>
            <p className="font-normal text-gray-500">Campus Boa Viagem</p>
          </div>
        </div>

        {/* Título do Documento */}
        <h2 className="text-center font-bold text-lg text-slate-800 mb-8 uppercase">
          Relatório de Horas Complementares
        </h2>

        {/* Dados do Aluno */}
        <div className="space-y-2 text-sm text-slate-700 mb-8">
          <p>
            <strong className="font-semibold text-slate-900">Nome:</strong>{" "}
            {nome}
          </p>
          <p>
            <strong className="font-semibold text-slate-900">Matrícula:</strong>{" "}
            {matricula}
          </p>
          <p>
            <strong className="font-semibold text-slate-900">Período:</strong>{" "}
            {periodo}
          </p>
        </div>

        {/* Texto Principal */}
        <div className="space-y-4 text-sm text-slate-700 flex-grow">
          <p>
            Total de horas complementares:{" "}
            <strong className="text-slate-900">100h</strong>
          </p>
          <p>Conforme comprovantes anexados no sistema.</p>
        </div>

        {/* Assinatura e Data */}
        <div className="mt-16 flex flex-col items-end text-sm text-slate-700">
          <p className="mb-12">Boa Viagem, {dataAtual}.</p>

          <div className="w-64 border-t border-slate-400 pt-1 text-center">
            <p className="text-xs">Coordenação de ADS</p>
          </div>
        </div>
      </div>

      {/* Ações */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
        <Button variant="outline" onClick={onVoltar} className="px-6">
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
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Editar Dados
        </Button>

        <Button className="px-8 shadow-md shadow-primary/20">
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
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Baixar PDF
        </Button>
      </div>

      {/* Aviso SEI */}
      <div className="bg-primary-light border border-primary/20 rounded-xl p-5 flex items-start gap-4">
        <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold italic text-sm">
          i
        </div>
        <div className="text-sm text-slate-700">
          <p className="font-bold text-primary mb-1">Atenção:</p>
          <p>
            Ao baixar o documento, lembre-se de enviá-lo para a{" "}
            <strong>SEI</strong>, utilizando o servidor do campus:
            <a
              href="http://www.hajcinweb.ifce.edu.br"
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline ml-1"
            >
              www.hajcinweb.ifce.edu.br
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
