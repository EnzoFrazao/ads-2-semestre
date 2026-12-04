"""Exercício guiado: filtrar números pares."""


def filtrar_pares(numeros):
    """Retorna apenas números divisíveis por dois."""
    return [numero for numero in numeros if numero % 2 == 0]


def main():
    numeros = [int(valor) for valor in input("Números separados por espaço: ").split()]
    print(f"Digitados: {numeros}")
    print(f"Pares: {filtrar_pares(numeros)}")


if __name__ == "__main__":
    main()

