/**
 * DADOS DO ESCRITÓRIO: este é o único arquivo a editar para personalizar o site.
 * Enquanto houver dados de exemplo, o build avisa e o site fica fora do Google.
 */
export const escritorio = {
  nome: 'Escritório Modelo',
  complemento: 'Advocacia',
  /** Endereço final do site, sem barra no fim. */
  url: 'https://www.exemplo.com.br',
  /** Registro da sociedade ou do(a) advogado(a) responsável. Obrigatório pela OAB. */
  oab: 'OAB/UF 00.000',
  /** Só números, com 55 + DDD. Ex.: 5511999998888 */
  whatsapp: '5500000000000',
  /** Só números, com DDD. */
  telefone: '0000000000',
  email: 'contato@exemplo.com.br',
  endereco: {
    rua: 'Rua Exemplo, 000, sala 00',
    bairro: 'Centro',
    cidade: 'Sua Cidade',
    uf: 'UF',
    cep: '00000-000',
  },
  horario: 'Segunda a sexta, das 9h às 18h',
  /** Aparece após o envio do formulário. Só prometa o que a equipe cumpre. */
  prazoResposta: 'até um dia útil',
  /**
   * URL que recebe o formulário (Formspree, Web3Forms, n8n, API própria...).
   * Vazio: o site oferece o envio da mesma mensagem por WhatsApp ou e-mail.
   */
  formEndpoint: '',
  equipe: [
    { nome: 'Nome do(a) advogado(a)', oab: 'OAB/UF 00.000', atuacao: 'Trabalhista e Previdenciário' },
    { nome: 'Nome do(a) advogado(a)', oab: 'OAB/UF 00.000', atuacao: 'Família, Sucessões e Consumidor' },
    { nome: 'Nome do(a) advogado(a)', oab: 'OAB/UF 00.000', atuacao: 'Cível, Contratos e Empresarial' },
  ],
};

/** Campos que ainda estão com dados de exemplo. */
export function pendencias(e = escritorio): string[] {
  const p: string[] = [];
  if (e.nome === 'Escritório Modelo') p.push('nome');
  if (e.url.includes('exemplo.com')) p.push('url');
  if (e.oab.includes('00.000')) p.push('oab');
  if (/^5500/.test(e.whatsapp)) p.push('whatsapp');
  if (/^0+$/.test(e.telefone)) p.push('telefone');
  if (e.email.includes('exemplo.com')) p.push('email');
  if (e.endereco.rua.includes('Exemplo') || e.endereco.cidade === 'Sua Cidade') p.push('endereco');
  if (e.equipe.some((m) => m.oab.includes('00.000'))) p.push('equipe');
  return p;
}
