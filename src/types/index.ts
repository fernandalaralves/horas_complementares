export interface Certificado {
  id: string;
  semestre: string;
  atividade: string;
  cargaHoraria: number;
  tipo: "Interna" | "Externa";
  dataInicioAtividade: string;
  dataFimAtividade: string;
  arquivoUrl?: string;
}

export interface Semestre {
  id: string;
  nome: string; // Ex: S1, S2
  horasConcluidas: number;
  horasTotais: number;
  certificados: Certificado[];
}

export interface Aluno {
  nome: string;
  matricula: string;
  anoInicio: number;
  dataConclusao: number;
  horasConcluidasGeral: number;
  horasTotaisGeral: number;
}
