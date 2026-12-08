import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  diferencaDaMedia,
  mediaDosTotais,
  nomeDaCategoria,
  resumirDespesas,
  valorDaDespesa,
} from './despesas.js'

// Amostras inventadas, no formato da API /deputados/{id}/despesas.
const d = (mes, tipoDespesa, valorDocumento, valorGlosa = 0, nomeFornecedor = 'Posto A') => ({
  mes,
  tipoDespesa,
  valorDocumento,
  valorGlosa,
  nomeFornecedor,
})

test('valor da despesa é o documento menos a glosa', () => {
  assert.equal(valorDaDespesa(d(1, 'X', 200, 50)), 150)
  assert.equal(valorDaDespesa({ valorDocumento: '10.5' }), 10.5)
  // A API às vezes manda a glosa como null.
  assert.equal(valorDaDespesa({ valorDocumento: 80, valorGlosa: null }), 80)
})

test('crédito de passagem (documento negativo) desconta do total', () => {
  assert.equal(valorDaDespesa(d(1, 'PASSAGEM AÉREA - SIGEPA', -300)), -300)
  const r = resumirDespesas([d(1, 'PASSAGEM AÉREA - SIGEPA', 1000), d(1, 'PASSAGEM AÉREA - SIGEPA', -300)])
  assert.equal(r.total, 700)
})

test('nome da categoria fica legível', () => {
  assert.equal(nomeDaCategoria('COMBUSTÍVEIS E LUBRIFICANTES.'), 'Combustíveis e lubrificantes')
  assert.equal(nomeDaCategoria('HOSPEDAGEM ,EXCETO DO PARLAMENTAR NO DISTRITO FEDERAL.'), 'Hospedagem, exceto do parlamentar no distrito federal')
  assert.equal(nomeDaCategoria('PASSAGEM AÉREA - SIGEPA'), 'Passagem aérea - SIGEPA')
  assert.equal(nomeDaCategoria(''), 'Sem categoria')
})

test('resumo soma por mês, categoria e fornecedor', () => {
  const r = resumirDespesas([
    d(1, 'TELEFONIA', 100, 0, 'Operadora'),
    d(1, 'COMBUSTÍVEIS E LUBRIFICANTES.', 300),
    d(3, 'COMBUSTÍVEIS E LUBRIFICANTES.', 200, 20),
  ])
  assert.equal(r.total, 580)
  assert.equal(r.quantidade, 3)
  assert.deepEqual(r.porMes.slice(0, 4), [400, 0, 180, 0])
  assert.equal(r.mesesComGasto, 2)
  assert.equal(r.mediaMensal, 290)
  assert.deepEqual(r.porCategoria.map((c) => [c.nome, c.valor]), [
    ['Combustíveis e lubrificantes', 480],
    ['Telefonia', 100],
  ])
  assert.deepEqual(r.fornecedores.map((f) => f.nome), ['Posto A', 'Operadora'])
})

test('resumo de lista vazia não quebra', () => {
  const r = resumirDespesas([])
  assert.equal(r.total, 0)
  assert.equal(r.mediaMensal, 0)
  assert.deepEqual(r.porCategoria, [])
})

test('média ignora quem não gastou e diferença vira fração', () => {
  assert.equal(mediaDosTotais([100, 300, 0, NaN]), 200)
  assert.equal(mediaDosTotais([]), 0)
  assert.equal(diferencaDaMedia(240, 200), 0.2)
  assert.equal(diferencaDaMedia(100, 0), null)
})
