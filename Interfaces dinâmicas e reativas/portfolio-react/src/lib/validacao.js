// Regras do formulário de contato. Devolve só os campos com erro.
const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validarContato({ nome, email, mensagem }) {
  const erros = {}
  if (!nome.trim()) erros.nome = 'Informe seu nome.'
  if (!EMAIL_VALIDO.test(email.trim())) erros.email = 'Informe um e-mail válido.'
  if (mensagem.trim().length < 10) erros.mensagem = 'A mensagem precisa ter pelo menos 10 caracteres.'
  return erros
}

// Sem backend: o envio abre o programa de e-mail com a mensagem pronta.
export function montarMailto({ nome, email, mensagem }, destino) {
  const assunto = encodeURIComponent(`Contato pelo portfólio — ${nome.trim()}`)
  const corpo = encodeURIComponent(`${mensagem.trim()}\n\n${nome.trim()} <${email.trim()}>`)
  return `mailto:${destino}?subject=${assunto}&body=${corpo}`
}
