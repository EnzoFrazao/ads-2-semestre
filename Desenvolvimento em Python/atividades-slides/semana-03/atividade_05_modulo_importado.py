"""Exercício guiado: reaproveitar funções de calculadora.py."""

from calculadora import multiplicar, somar


def orcamento(qtd, preco, frete=0):
    """Calcula o total do pedido com frete."""
    return somar(multiplicar(qtd, preco), frete)


if __name__ == "__main__":
    print(orcamento(3, 49.9, 15))

