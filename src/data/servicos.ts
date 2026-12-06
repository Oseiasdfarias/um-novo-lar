// Escopos dos serviços. O site não mostra preços: o orçamento é enviado depois do pré-diagnóstico.
// Nesta versão não oferecemos organização de mudança: só cômodos e manutenção.

/** Cômodos atendidos; alimentam o pedido de pré-diagnóstico. A despensa faz parte da cozinha. */
export const comodos = [
  { id: 'quarto', icone: 'cama', nome: 'Quarto', detalhe: 'guarda-roupa de até 4 portas, cômoda e criados' },
  { id: 'closet', icone: 'closet', nome: 'Closet', detalhe: 'roupas, calçados, bolsas e acessórios' },
  { id: 'cozinha', icone: 'panela', nome: 'Cozinha', detalhe: 'armários, gavetas e despensa' },
  { id: 'escritorio', icone: 'escritorio', nome: 'Escritório ou home office', detalhe: 'papéis, cabos e materiais' },
  { id: 'sala', icone: 'sofa', nome: 'Sala', detalhe: 'estante, rack e itens de uso diário' },
  { id: 'lavanderia', icone: 'lavanderia', nome: 'Lavanderia', detalhe: 'produtos, utensílios e roupa de cama' },
  { id: 'banheiro', icone: 'banheiro', nome: 'Banheiro', detalhe: 'gabinete, nichos e prateleiras' },
] as const;

export const incluiComodos = [
  { icone: 'etiqueta', texto: 'Etiquetas nos itens organizados por categoria' },
  { icone: 'limpeza', texto: 'Limpeza interna dos armários organizados' },
  { icone: 'guia', texto: 'Guia de Rotina do Lar em até 48 horas' },
] as const;

export const manutencao = [
  { icone: 'relogio', nome: 'Revisão avulsa', detalhe: 'Uma visita de até 3 horas para reajustar o que a rotina mudou.' },
  { icone: 'folha', nome: 'Plano trimestral', detalhe: 'Quatro revisões ao longo do ano, nas trocas de estação.' },
];

