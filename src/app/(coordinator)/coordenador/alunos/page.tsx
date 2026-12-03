"use client";

import { useState } from "react";

// Mock de dados: Turmas diminuindo conforme o semestre avança
const turmasMock = [
  {
    id: "S1",
    nome: "1º Semestre (S1)",
    alunos: [
      {
        id: 1,
        nome: "Ana Beatriz",
        matricula: "2024001122",
        horas: 10,
        total: 100,
      },
      {
        id: 2,
        nome: "Bruno Carvalho",
        matricula: "2024002233",
        horas: 20,
        total: 100,
      },
      {
        id: 3,
        nome: "Camila Rocha",
        matricula: "2024003344",
        horas: 0,
        total: 100,
      },
      {
        id: 4,
        nome: "Daniel Farias",
        matricula: "2024004455",
        horas: 15,
        total: 100,
      },
      {
        id: 5,
        nome: "Eduarda Martins",
        matricula: "2024005566",
        horas: 5,
        total: 100,
      },
      {
        id: 6,
        nome: "Felipe Nunes",
        matricula: "2024006677",
        horas: 30,
        total: 100,
      },
      {
        id: 7,
        nome: "Gabriela Silva",
        matricula: "2024007788",
        horas: 0,
        total: 100,
      },
      {
        id: 8,
        nome: "Henrique Alves",
        matricula: "2024008899",
        horas: 10,
        total: 100,
      },
      {
        id: 9,
        nome: "Isabela Costa",
        matricula: "2024009900",
        horas: 40,
        total: 100,
      },
      {
        id: 10,
        nome: "João Pedro",
        matricula: "2024010011",
        horas: 25,
        total: 100,
      },
      {
        id: 11,
        nome: "Karla Souza",
        matricula: "2024011122",
        horas: 0,
        total: 100,
      },
      {
        id: 12,
        nome: "Lucas Mendes",
        matricula: "2024012233",
        horas: 50,
        total: 100,
      },
    ],
  },
  {
    id: "S2",
    nome: "2º Semestre (S2)",
    alunos: [
      {
        id: 13,
        nome: "Mariana Lopes",
        matricula: "2023001122",
        horas: 30,
        total: 100,
      },
      {
        id: 14,
        nome: "Nicolas Reis",
        matricula: "2023002233",
        horas: 20,
        total: 100,
      },
      {
        id: 15,
        nome: "Olívia Ramos",
        matricula: "2023003344",
        horas: 10,
        total: 100,
      },
      {
        id: 16,
        nome: "Paulo Victor",
        matricula: "2023004455",
        horas: 0,
        total: 100,
      },
      {
        id: 17,
        nome: "Queila Fontes",
        matricula: "2023005566",
        horas: 45,
        total: 100,
      },
      {
        id: 18,
        nome: "Rafael Dias",
        matricula: "2023006677",
        horas: 15,
        total: 100,
      },
      {
        id: 19,
        nome: "Sofia Castro",
        matricula: "2023007788",
        horas: 60,
        total: 100,
      },
      {
        id: 20,
        nome: "Thiago Moura",
        matricula: "2023008899",
        horas: 5,
        total: 100,
      },
    ],
  },
  {
    id: "S3",
    nome: "3º Semestre (S3)",
    alunos: [
      {
        id: 21,
        nome: "Ualace Gomes",
        matricula: "2022001122",
        horas: 50,
        total: 100,
      },
      {
        id: 22,
        nome: "Vanessa Lima",
        matricula: "2022002233",
        horas: 40,
        total: 100,
      },
      {
        id: 23,
        nome: "Wagner Freitas",
        matricula: "2022003344",
        horas: 30,
        total: 100,
      },
      {
        id: 24,
        nome: "Xênia Barros",
        matricula: "2022004455",
        horas: 25,
        total: 100,
      },
      {
        id: 25,
        nome: "Yuri Aquino",
        matricula: "2022005566",
        horas: 80,
        total: 100,
      },
      {
        id: 26,
        nome: "Zilda Nogueira",
        matricula: "2022006677",
        horas: 10,
        total: 100,
      },
    ],
  },
  {
    id: "S4",
    nome: "4º Semestre (S4)",
    alunos: [
      {
        id: 27,
        nome: "Alice Monteiro",
        matricula: "2021001122",
        horas: 70,
        total: 100,
      },
      {
        id: 28,
        nome: "Bernardo Pires",
        matricula: "2021002233",
        horas: 60,
        total: 100,
      },
      {
        id: 29,
        nome: "Carla Teixeira",
        matricula: "2021003344",
        horas: 85,
        total: 100,
      },
      {
        id: 30,
        nome: "Diego Fonseca",
        matricula: "2021004455",
        horas: 45,
        total: 100,
      },
    ],
  },
  {
    id: "S5",
    nome: "5º Semestre (S5)",
    alunos: [
      {
        id: 31,
        nome: "Fernanda Lara",
        matricula: "2023001234",
        horas: 40,
        total: 100,
      },
      {
        id: 32,
        nome: "Gustavo Henrique",
        matricula: "2020001122",
        horas: 90,
        total: 100,
      },
      {
        id: 33,
        nome: "Helena Duarte",
        matricula: "2020002233",
        horas: 100,
        total: 100,
      },
      {
        id: 34,
        nome: "Igor Silveira",
        matricula: "2020003344",
        horas: 75,
        total: 100,
      },
      {
        id: 35,
        nome: "Julia Paiva",
        matricula: "2020004455",
        horas: 20,
        total: 100,
      },
    ],
  },
];

export default function AlunosPage() {
  // Estado para controlar qual semestre está aberto (padrão: S1 aberto)
  const [semestreAberto, setSemestreAberto] = useState<string | null>("S1");

  const toggleSemestre = (id: string) => {
    setSemestreAberto((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      {/* Header da Página */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Gestão de Alunos
        </h1>
        <p className="text-gray-500 mt-2">
          Acompanhe o progresso dos alunos agrupados por semestre.
        </p>
      </div>

      {/* Lista de Accordions (Semestres) */}
      <div className="space-y-4">
        {turmasMock.map((turma) => {
          const isOpen = semestreAberto === turma.id;

          return (
            <div
              key={turma.id}
              className={`bg-white rounded-2xl shadow-sm border transition-all duration-300 overflow-hidden ${
                isOpen ? "border-primary/30 shadow-md" : "border-gray-100"
              }`}
            >
              {/* Header do Accordion (Clicável) */}
              <button
                onClick={() => toggleSemestre(turma.id)}
                className="w-full px-6 py-5 flex items-center justify-between bg-white hover:bg-slate-50 transition-colors focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-colors ${
                      isOpen
                        ? "bg-primary text-white"
                        : "bg-primary-light text-primary"
                    }`}
                  >
                    {turma.id}
                  </div>
                  <div className="text-left">
                    <h2 className="text-lg font-bold text-slate-800">
                      {turma.nome}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {turma.alunos.length} alunos matriculados
                    </p>
                  </div>
                </div>

                {/* Ícone de Seta (Gira quando aberto) */}
                <div
                  className={`text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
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
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </button>

              {/* Conteúdo do Accordion (Lista de Alunos) */}
              <div
                className={`transition-all duration-300 ease-in-out ${
                  isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-6 pt-0 border-t border-gray-100 bg-slate-50/50">
                  <div className="mt-4 space-y-3">
                    {turma.alunos.map((aluno) => {
                      const progresso = (aluno.horas / aluno.total) * 100;
                      const isConcluido = aluno.horas >= aluno.total;

                      return (
                        <div
                          key={aluno.id}
                          className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          {/* Info do Aluno */}
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                isConcluido
                                  ? "bg-green-100 text-green-700"
                                  : "bg-primary-light text-primary"
                              }`}
                            >
                              {aluno.nome.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-slate-800 text-sm">
                                {aluno.nome}
                              </p>
                              <p className="text-xs text-gray-500">
                                Matrícula: {aluno.matricula}
                              </p>
                            </div>
                          </div>

                          {/* Progresso do Aluno */}
                          <div className="flex items-center gap-4 w-full sm:w-1/2">
                            <div className="flex-1">
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-gray-500 font-medium">
                                  Progresso
                                </span>
                                <span
                                  className={`font-bold ${isConcluido ? "text-green-600" : "text-primary"}`}
                                >
                                  {aluno.horas}h / {aluno.total}h
                                </span>
                              </div>
                              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all duration-500 ${isConcluido ? "bg-green-500" : "bg-primary"}`}
                                  style={{ width: `${progresso}%` }}
                                />
                              </div>
                            </div>

                            {isConcluido && (
                              <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                                Formado
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
