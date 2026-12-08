import assert from 'node:assert/strict'
import { test } from 'node:test'
import { montarMailto, validarContato } from './validacao.js'

test('campos vazios ou só com espaços geram os três erros', () => {
  assert.deepEqual(validarContato({ nome: '  ', email: '', mensagem: '   ' }), {
    nome: 'Informe seu nome.',
    email: 'Informe um e-mail válido.',
    mensagem: 'A mensagem precisa ter pelo menos 10 caracteres.',
  })
})

test('e-mail sem domínio é inválido', () => {
  const erros = validarContato({ nome: 'Ana', email: 'ana@', mensagem: 'Olá, tudo bem?' })
  assert.equal(erros.email, 'Informe um e-mail válido.')
})

test('dados válidos não geram erro', () => {
  assert.deepEqual(validarContato({ nome: 'Ana', email: 'ana@ex.com', mensagem: 'Olá, tudo bem?' }), {})
})

test('mailto codifica assunto e corpo', () => {
  const url = montarMailto({ nome: 'Ana', email: 'ana@ex.com', mensagem: 'Oi & tchau' }, 'eu@ex.com')
  assert.ok(url.startsWith('mailto:eu@ex.com?subject='))
  assert.ok(url.includes(encodeURIComponent('Contato pelo portfólio — Ana')))
  assert.ok(url.includes(encodeURIComponent('Oi & tchau')))
})
