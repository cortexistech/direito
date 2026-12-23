/** Prefixa caminhos internos com a base do deploy (ex.: GitHub Pages em subpasta). */
export const rota = (caminho: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + caminho;
