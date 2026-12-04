"""Exercício guiado: ordenar uma lista."""


def ordenar(numeros):
    """Retorna as versões crescente e decrescente."""
    crescente = sorted(numeros)
    return crescente, sorted(crescente, reverse=True)


if __name__ == "__main__":
    numeros = [int(valor) for valor in input("Números separados por espaço: ").split()]
    crescente, decrescente = ordenar(numeros)
    print(f"Crescente: {crescente}")
    print(f"Decrescente: {decrescente}")

