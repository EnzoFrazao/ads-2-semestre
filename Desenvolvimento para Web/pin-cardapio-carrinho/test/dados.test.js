const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { PRODUTOS, LOCAIS_ENTREGA } = require("../dados.js");

const raiz = path.join(__dirname, "..");
const categoriasValidas = ["cafes", "salgados", "doces", "bebidas"];

test("o cardápio tem 12 itens com id único", () => {
  assert.equal(PRODUTOS.length, 12);
  assert.equal(new Set(PRODUTOS.map((p) => p.id)).size, PRODUTOS.length);
});

test("todo item tem categoria válida, preço positivo e descrição", () => {
  for (const p of PRODUTOS) {
    assert.ok(categoriasValidas.includes(p.categoria), `${p.id}: categoria ${p.categoria}`);
    assert.ok(p.preco > 0, `${p.id}: preço`);
    assert.ok(p.nome && p.descricao, `${p.id}: nome e descrição`);
  }
});

test("todo item tem uma foto que existe na pasta do app", () => {
  for (const p of PRODUTOS) {
    assert.match(p.foto, /^fotos\/[a-z0-9-]+\.jpg$/, `${p.id}: caminho da foto`);
    assert.ok(fs.existsSync(path.join(raiz, p.foto)), `${p.id}: ${p.foto} não existe`);
  }
});

test("a entrega é só para os 5 locais do Oxygeni Hub", () => {
  assert.deepEqual(LOCAIS_ENTREGA, ["Sala Incode", "Sala Alpha", "Casulo", "Apple Lab", "Reset"]);
});
