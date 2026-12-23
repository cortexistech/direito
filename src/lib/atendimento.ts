/** Regras compartilhadas pelo atendimento guiado e pelo formulário. */

export const digitos = (v: string) => v.replace(/\D/g, '');

/** Celular ou fixo brasileiro com DDD; aceita o prefixo 55. Devolve só DDD + número, ou null. */
export function telefoneValido(v: string): string | null {
  let d = digitos(v);
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2);
  return /^[1-9][1-9](9\d{8}|[2-5]\d{7})$/.test(d) ? d : null;
}

export function formatarTelefone(v: string): string {
  let d = digitos(v);
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length < 3) return d;
  const corte = d.length > 10 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, corte)}${d.length > corte ? `-${d.slice(corte)}` : ''}`;
}

export const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export const linkWhatsApp = (numero: string, texto: string) =>
  `https://wa.me/${digitos(numero)}?text=${encodeURIComponent(texto)}`;

/** Monta "Rótulo: valor" por linha, ignorando campos vazios. */
export function montarMensagem(abertura: string, campos: [string, string | undefined][]): string {
  const linhas = campos.filter(([, v]) => v?.trim()).map(([k, v]) => `${k}: ${v!.trim()}`);
  return [abertura, '', ...linhas].join('\n').trim();
}
