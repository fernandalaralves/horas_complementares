"use client";

const historyMock = [
  {
    id: 1,
    aluno: "Carlos Andrade",
    matricula: "2022004321",
    semestre: "S2",
    atividade: "Participação em Hackathon",
    carga: 30,
    dataAvaliacao: "12/10/2024",
    status: "Aprovado",
  },
  {
    id: 2,
    aluno: "Beatriz Lima",
    matricula: "2023001122",
    semestre: "S1",
    atividade: "Curso de Inglês (50h)",
    carga: 50,
    dataAvaliacao: "10/10/2024",
    status: "Aprovado",
  },
  {
    id: 3,
    aluno: "Lucas Pereira",
    matricula: "2021009876",
    semestre: "S4",
    atividade: "Semana Acadêmica",
    carga: 15,
    dataAvaliacao: "08/10/2024",
    status: "Rejeitado",
  },
  {
    id: 4,
    aluno: "Juliana Costa",
    matricula: "2023003344",
    semestre: "S2",
    atividade: "Monitoria de Cálculo",
    carga: 40,
    dataAvaliacao: "05/10/2024",
    status: "Aprovado",
  },
  {
    id: 5,
    aluno: "Ricardo Nunes",
    matricula: "2022005566",
    semestre: "S3",
    atividade: "Certificado de Palestra",
    carga: 5,
    dataAvaliacao: "01/10/2024",
    status: "Rejeitado",
  },
];

export default function HistoricoPage() {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      {/* Header da Página */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Histórico de Avaliações
        </h1>
        <p className="text-gray-500 mt-2">
          Consulte os certificados que já foram aprovados ou rejeitados.
        </p>
      </div>

      {/* Tabela de Histórico */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800">
            Registros Recentes
          </h2>

          {/* Filtro Mock (Apenas visual por enquanto) */}
          <select className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-slate-600 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option value="todos">Todos os status</option>
            <option value="aprovado">Apenas Aprovados</option>
            <option value="rejeitado">Apenas Rejeitados</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold">Aluno</th>
                <th className="p-4 font-semibold">Atividade</th>
                <th className="p-4 font-semibold text-center">Carga</th>
                <th className="p-4 font-semibold text-center">
                  Data da Avaliação
                </th>
                <th className="p-4 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-slate-700">
              {historyMock.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="p-4">
                    <p className="font-semibold text-slate-800">{item.aluno}</p>
                    <p className="text-xs text-gray-500">
                      {item.matricula} • {item.semestre}
                    </p>
                  </td>
                  <td className="p-4">{item.atividade}</td>
                  <td className="p-4 text-center font-bold text-primary">
                    {item.carga}h
                  </td>
                  <td className="p-4 text-center text-gray-500">
                    {item.dataAvaliacao}
                  </td>
                  <td className="p-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        item.status === "Aprovado"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
