// Escopos dos serviços. O site não mostra preços: o orçamento é enviado depois do pré-diagnóstico.
// Nesta versão não oferecemos organização de mudança: só cômodos e manutenção.

/** Cômodos do Espaço em Harmonia; alimentam o pedido de pré-diagnóstico. */
export const comodos = [
  { id: 'quarto', nome: 'Quarto', detalhe: 'guarda-roupa de até 4 portas, cômoda e criados' },
  { id: 'closet', nome: 'Closet', detalhe: 'roupas, calçados, bolsas e acessórios' },
  { id: 'cozinha', nome: 'Cozinha', detalhe: 'armários, gavetas e bancada' },
  { id: 'escritorio', nome: 'Escritório ou home office', detalhe: 'papéis, cabos e materiais' },
  { id: 'sala', nome: 'Sala', detalhe: 'estante, rack e itens de uso diário' },
  { id: 'despensa', nome: 'Despensa', detalhe: 'alimentos por categoria e validade' },
  { id: 'lavanderia', nome: 'Lavanderia', detalhe: 'produtos, utensílios e roupa de cama' },
  { id: 'banheiro', nome: 'Banheiro', detalhe: 'gabinete, nichos e prateleiras' },
] as const;

export const incluiComodos = [
  'Triagem com você: fica, doa, descarta ou decide depois',
  'Categorias e zonas pensadas pela frequência de uso',
  'Etiquetas nos organizadores e prateleiras',
  'Guia de Rotina do Lar em até 48 horas',
  'Check-in remoto entre 20 e 30 dias, com data marcada',
];

export const manutencao = [
  { nome: 'Check-in remoto', detalhe: 'Entre 20 e 30 dias depois da organização, já incluído.' },
  { nome: 'Revisão avulsa', detalhe: 'Uma visita de até 3 horas para reajustar o que a rotina mudou.' },
  { nome: 'Plano trimestral', detalhe: 'Quatro revisões ao longo do ano, nas trocas de estação.' },
];

