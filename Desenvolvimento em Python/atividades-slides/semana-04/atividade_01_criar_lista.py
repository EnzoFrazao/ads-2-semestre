"""Exercício guiado: criar uma lista de números."""


def criar_lista(numeros):
    """Retorna uma cópia dos números informados."""
    return list(numeros)


def main():
    quantidade = int(input("Quantos números? "))
    numeros = [int(input("Digite um número: ")) for _ in range(quantidade)]
    print(f"Lista: {numeros}")
    print(f"Tamanho: {len(numeros)}")


if __name__ == "__main__":
    main()

