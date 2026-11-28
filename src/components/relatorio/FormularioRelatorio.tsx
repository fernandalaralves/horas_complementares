"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PreviewRelatorio } from "./PreviewRelatorio";

export function FormularioRelatorio() {
  const [isGerado, setIsGerado] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    matricula: "",
    anoInicio: "",
    dataConclusao: "",
  });

  // Classes padrão
  const inputBaseClass =
    "w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-gray-400 text-sm";
  const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";
  const iconClass = "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGerado(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (isGerado) {
    return (
      <PreviewRelatorio
        nome={formData.nome}
        matricula={formData.matricula}
        anoInicio={formData.anoInicio}
        dataConclusao={formData.dataConclusao}
        onVoltar={() => setIsGerado(false)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Nome Completo */}
      <div>
        <label className={labelClass}>Nome completo</label>
        <div className="relative">
          <svg
            className={iconClass}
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
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <input
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            className={inputBaseClass}
            placeholder="Digite seu nome completo"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Matrícula */}
        <div>
          <label className={labelClass}>Matrícula</label>
          <div className="relative">
            <svg
              className={iconClass}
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
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            <input
              type="text"
              name="matricula"
              value={formData.matricula}
              onChange={handleChange}
              className={inputBaseClass}
              placeholder="Ex: 2023001234"
              required
            />
          </div>
        </div>

        {/* Ano de Início */}
        <div>
          <label className={labelClass}>Ano de início</label>
          <div className="relative">
            <svg
              className={iconClass}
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
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <input
              type="number"
              name="anoInicio"
              value={formData.anoInicio}
              onChange={handleChange}
              className={inputBaseClass}
              placeholder="Ex: 2024"
              min="2000"
              max="2100"
              required
            />
          </div>
        </div>

        {/* Data de Conclusão */}
        <div>
          <label className={labelClass}>Data de conclusão</label>
          <div className="relative">
            <svg
              className={iconClass}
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
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <input
              type="number"
              name="dataConclusao"
              value={formData.dataConclusao}
              onChange={handleChange}
              className={inputBaseClass}
              placeholder="Ex: 2025"
              min="2000"
              max="2100"
              required
            />
          </div>
        </div>
      </div>

      <div className="pt-8 flex justify-center">
        <Button
          type="submit"
          className="px-8 py-3 shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 transition-all"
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
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          Gerar Relatório Final
        </Button>
      </div>
    </form>
  );
}
