// Dados de contato e de lançamento. Preencha antes de publicar o site.
export const contato = {
  /** WhatsApp com DDI e DDD, só números. Ex.: '5511912345678'. Vazio = botões levam para a seção de contato. */
  whatsapp: '',
  /** Número para exibir. Ex.: '(11) 91234-5678'. */
  whatsappExibicao: '',
  /** Usuário do Instagram, sem @. Confirmar se está livre antes (checklist do nome). */
  instagram: '',
  email: '',
};

export const lancamento = {
  /** Preço de lançamento vale até esta data ou 10 atendimentos (Manual, Parte 3.6). */
  validoAte: '31/03/2027',
};

/** Mensagem que já abre escrita no WhatsApp (triagem da Mensagem 1 do Manual). */
export const mensagemInicial =
  'Olá! Vim pelo site da Um novo lar e queria um pré-diagnóstico. ' +
  'Cômodos: __ | Bairro: __ | Melhor período: __';

export function linkWhatsApp(texto: string = mensagemInicial): string {
  if (!contato.whatsapp) return '#contato';
  return `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(texto)}`;
}
