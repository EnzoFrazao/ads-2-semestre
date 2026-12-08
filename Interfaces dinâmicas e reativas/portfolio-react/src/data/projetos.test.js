import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cores } from '../lib/cores.js'
import { opcoesDeFiltro } from '../lib/filtros.js'
import { projetos } from './projetos.js'

test('todo projeto tem link público ou está marcado como código fechado', () => {
  for (const projeto of projetos) {
    assert.ok(projeto.link || projeto.fechado, `${projeto.id} sem link e sem "fechado"`)
  }
})

test('toda cor de projeto existe em lib/cores.js', () => {
  for (const projeto of projetos) assert.ok(cores[projeto.cor], `${projeto.id}: cor ${projeto.cor}`)
})

test('filtro dos projetos reais', () => {
  assert.deepEqual(opcoesDeFiltro(projetos), ['todos', 'Docker', 'n8n', 'PostgreSQL', 'Python'])
})
