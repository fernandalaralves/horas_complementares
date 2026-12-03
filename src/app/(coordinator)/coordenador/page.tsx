"use client";

import { useState } from "react";

const pendingCertificatesMock = [
  {
    id: 1,
    aluno: "Fernanda Lara",
    matricula: "2023001234",
    semestre: "S3",
    atividade: "Curso de Python",
    carga: 20,
    tipo: "Externa",
  },
  {
    id: 2,
    aluno: "João Silva",
    matricula: "2023005678",
    semestre: "S1",
    atividade: "Semana de Tecnologia",
    carga: 10,
    tipo: "Interna",
  },
  {
    id: 3,
    aluno: "Maria Souza",
    matricula: "2023009012",
    semestre: "S2",
    atividade: "Monitoria",
    carga: 40,
    tipo: "Interna",
  },
];

export default function CoordenadorPage() {
  const [certificados, setCertificados] = useState(pendingCertificatesMock);

  // Alteração: Adicionado o parâmetro 'nomeAluno' para deixar o alerta mais amigável
  const handleAprovar = (id: number, nomeAluno: string) => {
    setCertificados((prev) => prev.filter((c) => c.id !== id));
    alert(`Certificado de ${nomeAluno} Aprovado com sucesso!`);
  };

  const handleRejeitar = (id: number, nomeAluno: string) => {
    setCertificados((prev) => prev.filter((c) => c.id !== id));
    alert(`Certificado de ${nomeAluno} Rejeitado.`);
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Painel do Coordenador
        </h1>
        <p className="text-gray-500 mt-2">
          Gerencie e valide os certificados enviados pelos alunos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">
              Pendentes
            </p>
            <p className="text-3xl font-bold text-primary">
              {certificados.length}
            </p>
          </div>
          <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center text-primary">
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
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">
              Aprovados (Hoje)
            </p>
            <p className="text-3xl font-bold text-green-600">12</p>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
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
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">
              Total de Alunos
            </p>
            <p className="text-3xl font-bold text-slate-800">45</p>
          </div>
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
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
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-slate-800">
            Certificados Aguardando Validação
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold">Aluno</th>
                <th className="p-4 font-semibold">Semestre</th>
                <th className="p-4 font-semibold">Atividade</th>
                <th className="p-4 font-semibold text-center">Carga</th>
                <th className="p-4 font-semibold text-center">Tipo</th>
                <th className="p-4 font-semibold text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-slate-700">
              {certificados.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    Nenhum certificado pendente no momento.
                  </td>
                </tr>
              ) : (
                certificados.map((cert) => (
                  <tr
                    key={cert.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">
                        {cert.aluno}
                      </p>
                      <p className="text-xs text-gray-500">{cert.matricula}</p>
                    </td>
                    <td className="p-4 font-medium">{cert.semestre}</td>
                    <td className="p-4">{cert.atividade}</td>
                    <td className="p-4 text-center font-bold text-primary">
                      {cert.carga}h
                    </td>
                    <td className="p-4 text-center">
                      <span className="px-2 py-1 bg-slate-100 rounded text-xs font-medium">
                        {cert.tipo}
                      </span>
                    </td>
                    <td className="p-4 flex justify-end gap-2">
                      {/* Passando o nome do aluno para a função */}
                      <button
                        onClick={() => handleAprovar(cert.id, cert.aluno)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Aprovar"
                      >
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
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </button>
                      {/* Passando o nome do aluno para a função */}
                      <button
                        onClick={() => handleRejeitar(cert.id, cert.aluno)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Rejeitar"
                      >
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
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
