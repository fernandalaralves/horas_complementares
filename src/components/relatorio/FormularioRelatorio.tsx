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
    "w-full border border-gray-200 rounded-lg px-4 py-2.5 text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-gray-400 text-sm";
  const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";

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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Matrícula */}
        <div>
          <label className={labelClass}>Matrícula</label>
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

        {/* Ano de Início */}
        <div>
          <label className={labelClass}>Ano de início</label>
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

        {/* Data de Conclusão */}
        <div>
          <label className={labelClass}>Data de conclusão</label>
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

      <div className="pt-8 flex justify-center">
        <Button
          type="submit"
          className="px-8 py-3 shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 transition-all"
        >
          Gerar Relatório Final
        </Button>
      </div>
    </form>
  );
}
