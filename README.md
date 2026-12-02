# Chronos- Sistema de Gerenciamento de Horas Complementares

Plataforma web para registro, validação e acompanhamento de horas complementares dos estudantes de ADS. O sistema permite o envio de certificados em PDF, a análise pela coordenação e o cálculo automático do progresso do aluno.

## Funcionalidades

- **Envio de Certificados:** Upload de PDF com dados da atividade (carga horária, datas, etc.).
- **Aprovação da Coordenação:** Análise manual de cada certificado (Pendente, Aprovado ou Reprovado).
- **Dashboard do Aluno:** Acompanhamento visual do progresso (horas aprovadas, pendentes e reprovadas).
- **Cálculo Automático:** Limite de 20h por semestre, totalizando 100h ao final do curso.

## Tecnologias

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Banco de Dados:** Prisma (em configuração)
- **Qualidade:** ESLint, Prettier, Husky, Lint-staged

## Como Executar

```bash
# Clone o repositório
git clone https://github.com/fernandalaralves/horas_complementares.git
cd horas_complementares

# Instale as dependências
npm install

# Inicie o servidor
npm run dev
```
