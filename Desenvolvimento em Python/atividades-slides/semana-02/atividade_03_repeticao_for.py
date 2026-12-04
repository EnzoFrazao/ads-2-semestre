"""Exercício guiado: exibir os números de 1 a 10."""


def numeros_de_um_a_dez():
    """Retorna a sequência inclusiva de 1 até 10."""
    return list(range(1, 11))


def main():
    for numero in numeros_de_um_a_dez():
        print(numero)


if __name__ == "__main__":
    main()

