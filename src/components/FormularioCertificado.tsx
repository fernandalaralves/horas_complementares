"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/Button";

export function FormularioCertificado() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Classes padrão para os inputs seguindo o design
  const inputBaseClass =
    "w-full border border-gray-200 rounded-lg px-4 py-2.5 text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-gray-400 text-sm";
  const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui futuramente chamaremos a action do backend
    console.log("Formulário enviado!", { file });
    alert("Certificado anexado com sucesso! (Mock)");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Área de Upload (Dropzone) */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`w-full rounded-xl border-2 border-dashed flex flex-col items-center justify-center py-12 px-4 cursor-pointer transition-colors ${
          isDragging
            ? "border-primary bg-primary-light"
            : "border-primary/30 bg-primary-light/30 hover:bg-primary-light/50"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".pdf,.png,.jpg,.jpeg"
        />

        <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>

        {file ? (
          <div className="text-center">
            <p className="text-primary font-semibold">{file.name}</p>
            <p className="text-xs text-gray-500 mt-1">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-lg font-bold text-slate-700">
              Anexar certificado
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Arraste o arquivo ou clique para selecionar
            </p>
            <p className="text-xs text-gray-400 mt-4">
              Formatos aceitos: PDF, PNG, JPG (Max. 5MB)
            </p>
          </div>
        )}
      </div>

      {/* Grid de Campos do Formulário */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Semestre */}
        <div>
          <label className={labelClass}>Semestre</label>
          <select className={inputBaseClass} required defaultValue="">
            <option value="" disabled>
              Selecione
            </option>
            <option value="S1">S1</option>
            <option value="S2">S2</option>
            <option value="S3">S3</option>
            <option value="S4">S4</option>
            <option value="S5">S5</option>
          </select>
        </div>

        {/* Atividade Realizada */}
        <div>
          <label className={labelClass}>Atividade realizada</label>
          <input
            type="text"
            className={inputBaseClass}
            placeholder="Ex: Curso de Informática"
            required
          />
        </div>

        {/* Data de Início do Semestre */}
        <div>
          <label className={labelClass}>Data de início do semestre</label>
          <input type="date" className={inputBaseClass} required />
        </div>

        {/* Carga Horária */}
        <div>
          <label className={labelClass}>Carga horária</label>
          <input
            type="number"
            className={inputBaseClass}
            placeholder="Ex: 20"
            min="1"
            required
          />
        </div>

        {/* Interna / Externa */}
        <div>
          <label className={labelClass}>Interna / Externa</label>
          <select className={inputBaseClass} required defaultValue="">
            <option value="" disabled>
              Selecione
            </option>
            <option value="Interna">Interna (IFCE)</option>
            <option value="Externa">Externa</option>
          </select>
        </div>

        {/* Data Início Atividade */}
        <div>
          <label className={labelClass}>Data início da atv</label>
          <input type="date" className={inputBaseClass} required />
        </div>

        {/* Data Fim Atividade */}
        <div className="md:col-span-2 md:w-1/2 md:pr-3">
          <label className={labelClass}>Data fim da atv</label>
          <input type="date" className={inputBaseClass} required />
        </div>
      </div>

      {/* Botão de Envio */}
      <div className="pt-6 border-t border-gray-100 flex justify-center">
        <Button
          type="submit"
          className="w-full md:w-auto px-10 py-3 shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 transition-all"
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
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          Anexar Certificado
        </Button>
      </div>
    </form>
  );
}
