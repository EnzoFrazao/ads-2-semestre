import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buscarRepositorios, mapearRepositorios } from './github.js'

test('remove forks e corta em 6', () => {
  const lista = Array.from({ length: 9 }, (_, i) => ({
    id: i,
    name: `r${i}`,
    fork: i === 0,
    html_url: 'u',
    stargazers_count: 0,
    pushed_at: '2026-12-01T00:00:00Z',
  }))
  const repos = mapearRepositorios(lista)
  assert.equal(repos.length, 6)
  assert.equal(repos[0].nome, 'r1')
  assert.equal(repos[0].descricao, 'Sem descrição.')
  assert.equal(repos[0].linguagem, null)
  assert.equal(repos[0].atualizadoEm, '2026-12-01T00:00:00Z')
})

test('HTTP 403 vira mensagem de limite', async () => {
  const falso = async () => ({ ok: false, status: 403 })
  await assert.rejects(buscarRepositorios(undefined, falso), {
    message: 'Limite de consultas da API do GitHub atingido. Tente de novo em alguns minutos.',
  })
})

test('outro erro HTTP cita o status', async () => {
  const falso = async () => ({ ok: false, status: 500 })
  await assert.rejects(buscarRepositorios(undefined, falso), {
    message: 'Não foi possível carregar os repositórios (HTTP 500).',
  })
})

test('sucesso devolve a lista mapeada', async () => {
  const falso = async () => ({
    ok: true,
    status: 200,
    json: async () => [{ id: 1, name: 'portfolio', description: 'Meu site', language: 'JavaScript', stargazers_count: 2, html_url: 'h', pushed_at: 'd', fork: false }],
  })
  const repos = await buscarRepositorios(undefined, falso)
  assert.deepEqual(repos, [
    { id: 1, nome: 'portfolio', descricao: 'Meu site', linguagem: 'JavaScript', estrelas: 2, atualizadoEm: 'd', url: 'h' },
  ])
})
