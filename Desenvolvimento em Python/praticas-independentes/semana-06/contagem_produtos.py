"""Contagem de produtos vendidos com Counter."""

from collections import Counter


def contar_vendas(vendas):
    """Retorna quantidades por produto."""
    return Counter(vendas)


if __name__ == "__main__":
    vendas = input("Produtos vendidos separados por vírgula: ").split(",")
    for produto, quantidade in contar_vendas(item.strip() for item in vendas).most_common():
        print(f"{produto}: {quantidade} unidade(s)")

