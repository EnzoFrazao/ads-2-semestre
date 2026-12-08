import assert from 'node:assert/strict'
import { test } from 'node:test'
import { filtrarProjetos, opcoesDeFiltro } from './filtros.js'

const lista = [
  { id: 'a', stack: ['Python', 'Docker'] },
  { id: 'b', stack: ['Python', 'React'] },
  { id: 'c', stack: ['Docker', 'Go'] },
]

test('opções = "todos" + stacks presentes em 2+ projetos, em ordem alfabética', () => {
  assert.deepEqual(opcoesDeFiltro(lista), ['todos', 'Docker', 'Python'])
})

test('"todos" devolve a lista inteira', () => {
  assert.equal(filtrarProjetos(lista, 'todos').length, 3)
})

test('filtro devolve só quem usa a stack', () => {
  assert.deepEqual(
    filtrarProjetos(lista, 'Python').map((p) => p.id),
    ['a', 'b'],
  )
})
