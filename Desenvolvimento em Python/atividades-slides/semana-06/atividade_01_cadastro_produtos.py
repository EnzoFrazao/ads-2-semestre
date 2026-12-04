"""Exercício guiado: cadastro e consulta com dicionários."""


def consultar_produto(produtos, nome):
    """Retorna o produto com o nome solicitado ou None."""
    return next((produto for produto in produtos if produto.get("nome") == nome), None)


def main():
    produtos = []
    for indice in range(3):
        produtos.append(
            {
                "nome": input(f"Nome do produto {indice + 1}: "),
                "categoria": input("Categoria: "),
                "preco": float(input("Preço: R$ ")),
            }
        )
    produto = consultar_produto(produtos, input("Produto para consultar: "))
    if produto:
        print(f"Nome: {produto.get('nome')}")
        print(f"Categoria: {produto.get('categoria')}")
        print(f"Preço: R$ {produto.get('preco'):.2f}")
    else:
        print("Produto não encontrado.")


if __name__ == "__main__":
    main()

