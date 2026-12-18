// Constantes de negócio — alterar em um único lugar quando o professor confirmar
export const META_TOTAL_HORAS = 100;
export const META_HORAS_SEMESTRE = 20; // TODO: confirmar com professor (20 ou 40)
export const SEMESTRES_IDS = ["S1", "S2", "S3", "S4", "S5"] as const;

export type SemestreId = (typeof SEMESTRES_IDS)[number];

export interface CertificadoBase {
  semestre: string;
  cargaHoraria: number;
}

/**
 * Horas contabilizadas em um semestre, respeitando o cap (RN07/RN16).
 * Excedente não compensa outro semestre (RN09).
 */
export function horasSemestre(
  certificados: CertificadoBase[],
  semestreId: string,
  metaHoras: number = META_HORAS_SEMESTRE,
): number {
  const total = certificados
    .filter((c) => c.semestre === semestreId)
    .reduce((acc, c) => acc + (c.cargaHoraria || 0), 0);
  return Math.min(total, metaHoras);
}

/**
 * Horas totais contabilizadas (soma dos semestres, cada um com cap).
 */
export function horasTotais(
  certificados: CertificadoBase[],
  semestres: readonly string[] = SEMESTRES_IDS,
  metaHoras: number = META_HORAS_SEMESTRE,
): number {
  return semestres.reduce(
    (acc, id) => acc + horasSemestre(certificados, id, metaHoras),
    0,
  );
}

/**
 * Percentual de conclusão em relação à meta total (RN10). Retorna 0–100.
 */
export function percentualConclusao(
  horas: number,
  metaTotal: number = META_TOTAL_HORAS,
): number {
  if (metaTotal <= 0) return 0;
  return Math.min((horas / metaTotal) * 100, 100);
}

/**
 * Verifica se o período da atividade sobrepõe o período do semestre (RN19/RN21).
 * Sobreposição parcial já conta. Retorna false se alguma data for inválida.
 */
export function validarSobreposicao(
  atividadeInicio: string,
  atividadeFim: string,
  semestreInicio: string,
  semestreFim: string,
): boolean {
  const aIni = new Date(atividadeInicio).getTime();
  const aFim = new Date(atividadeFim).getTime();
  const sIni = new Date(semestreInicio).getTime();
  const sFim = new Date(semestreFim).getTime();
  if ([aIni, aFim, sIni, sFim].some(Number.isNaN)) return false;
  if (aIni > aFim || sIni > sFim) return false;
  return aIni <= sFim && aFim >= sIni;
}

/**
 * Conta quantos certificados existem em um semestre (para exibir slots preenchidos).
 */
export function contarCertificados(
  certificados: CertificadoBase[],
  semestreId: string,
): number {
  return certificados.filter((c) => c.semestre === semestreId).length;
}
