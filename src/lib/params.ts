/** Número de página de `?pagina=`: valores inválidos o menores a 1 valen 1. */
export function parsePage(raw: string | undefined): number {
  const n = Number(raw);
  return Number.isSafeInteger(n) && n > 0 ? Math.min(n, 1_000_000) : 1;
}
