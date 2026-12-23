export interface Area {
  slug: string;
  /** Nome curto, usado na fachada e nos formulários. */
  nome: string;
  titulo: string;
  resumo: string;
  intro: string;
  situacoes: string[];
  documentos: string[];
  prazo: { titulo: string; texto: string; base: string };
}

export const areas: Area[] = [
  {
    slug: 'trabalhista',
    nome: 'Trabalhista',
    titulo: 'Direito do Trabalho',
    resumo: 'Demissão, horas extras, verbas não pagas',
    intro: 'Orientação para quem trabalha ou trabalhou, com ou sem carteira assinada: conferência da rescisão, negociação e, quando necessário, ação na Justiça do Trabalho.',
    situacoes: ['Fui demitido e tenho dúvidas sobre a rescisão', 'Fiz horas extras e não recebi', 'Trabalhei sem carteira assinada', 'Sofri acidente ou adoeci no trabalho', 'Sofri assédio no trabalho'],
    documentos: ['Carteira de trabalho (física ou digital)', 'Contracheques e extrato do FGTS', 'Termo de rescisão, se houver', 'Mensagens, escalas ou registros de ponto'],
    prazo: { titulo: 'Dois anos após a saída', texto: 'Depois do fim do contrato, em regra há dois anos para entrar com a ação, que alcança os últimos cinco anos contados do ajuizamento.', base: 'Constituição Federal, art. 7º, XXIX' },
  },
  {
    slug: 'familia-e-sucessoes',
    nome: 'Família',
    titulo: 'Família e Sucessões',
    resumo: 'Divórcio, guarda, pensão, inventário',
    intro: 'Apoio em mudanças que envolvem pessoas próximas. Sempre que possível, o caminho começa pelo acordo, que costuma ser mais rápido e menos desgastante.',
    situacoes: ['Quero me divorciar', 'Preciso definir guarda ou convivência', 'Preciso pedir ou rever pensão alimentícia', 'Preciso fazer um inventário', 'Quero planejar a sucessão ou fazer testamento'],
    documentos: ['Certidão de casamento ou de nascimento', 'Documentos dos filhos, se houver', 'Lista de bens e dívidas', 'Certidão de óbito, em caso de inventário'],
    prazo: { titulo: 'Dois meses para o inventário', texto: 'O inventário deve ser aberto em até dois meses após o falecimento. Ainda é possível fazer depois, mas pode haver multa sobre o imposto estadual.', base: 'Código de Processo Civil, art. 611' },
  },
  {
    slug: 'previdenciario',
    nome: 'Previdência',
    titulo: 'Direito Previdenciário',
    resumo: 'Aposentadoria, auxílios, benefício negado',
    intro: 'Análise do histórico de contribuições, pedido de benefícios ao INSS e recurso quando o pedido é negado, na via administrativa ou judicial.',
    situacoes: ['O INSS negou meu benefício', 'Quero saber quando posso me aposentar', 'Preciso de auxílio por incapacidade', 'Quero pedir BPC/LOAS', 'Quero pedir pensão por morte'],
    documentos: ['Extrato de contribuições (CNIS), no Meu INSS', 'Carteiras de trabalho e carnês', 'Carta de indeferimento, se houver', 'Laudos e exames, em caso de incapacidade'],
    prazo: { titulo: '30 dias para recorrer ao INSS', texto: 'O recurso administrativo contra a negativa deve ser apresentado em até 30 dias da ciência da decisão. Perdido esse prazo, outros caminhos podem existir.', base: 'Decreto nº 3.048/1999, art. 305' },
  },
  {
    slug: 'consumidor',
    nome: 'Consumidor',
    titulo: 'Direito do Consumidor',
    resumo: 'Cobrança indevida, plano de saúde, bancos',
    intro: 'Atuação em problemas com bancos, planos de saúde, companhias aéreas, lojas e prestadores de serviço, da reclamação formal à ação judicial.',
    situacoes: ['Meu nome foi negativado indevidamente', 'O plano de saúde negou cobertura', 'Recebi uma cobrança que não reconheço', 'Comprei um produto com defeito', 'Tive problema com voo ou bagagem'],
    documentos: ['Nota fiscal, contrato ou comprovante', 'Protocolos de atendimento', 'E-mails, mensagens e capturas de tela', 'Faturas ou extratos com a cobrança'],
    prazo: { titulo: '30 ou 90 dias para reclamar', texto: 'Para defeitos aparentes, são 30 dias em produtos e serviços não duráveis e 90 dias nos duráveis. Em compras pela internet, há sete dias para desistir.', base: 'Código de Defesa do Consumidor, arts. 26 e 49' },
  },
  {
    slug: 'civel-e-contratos',
    nome: 'Cível',
    titulo: 'Cível e Contratos',
    resumo: 'Contratos, imóveis, indenizações, dívidas',
    intro: 'Elaboração e revisão de contratos, questões de imóveis e vizinhança, cobranças e pedidos de indenização.',
    situacoes: ['Preciso elaborar ou revisar um contrato', 'A outra parte descumpriu o contrato', 'Tenho um problema com imóvel ou aluguel', 'Quero cobrar uma dívida', 'Sofri um dano e quero reparação'],
    documentos: ['Contrato e aditivos', 'Comprovantes de pagamento', 'Mensagens e notificações trocadas', 'Matrícula do imóvel, se for o caso'],
    prazo: { titulo: 'Três anos para reparação civil', texto: 'Pedidos de indenização entre particulares em regra prescrevem em três anos. Outras situações têm prazos diferentes, por isso cada caso pede análise.', base: 'Código Civil, arts. 205 e 206' },
  },
  {
    slug: 'empresarial',
    nome: 'Empresarial',
    titulo: 'Direito Empresarial',
    resumo: 'Sociedades, contratos, consultoria',
    intro: 'Suporte jurídico para abrir, organizar e proteger o negócio: contrato social, relação entre sócios, contratos com clientes e fornecedores e defesa em processos.',
    situacoes: ['Quero abrir ou regularizar uma empresa', 'Tenho um conflito entre sócios', 'Preciso de contratos para o meu negócio', 'Minha empresa está sendo processada', 'Preciso de assessoria jurídica contínua'],
    documentos: ['Contrato social e alterações', 'Cartão CNPJ', 'Contratos em discussão', 'Citação ou notificação recebida, se houver'],
    prazo: { titulo: '15 dias úteis para a defesa', texto: 'Em processos cíveis comuns, a contestação em regra deve ser apresentada em 15 dias úteis. Recebeu uma citação? Procure orientação logo.', base: 'Código de Processo Civil, arts. 219 e 335' },
  },
];
