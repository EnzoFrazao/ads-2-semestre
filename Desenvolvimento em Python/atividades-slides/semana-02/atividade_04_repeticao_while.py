"""Exercício guiado: ler números até o sentinela zero."""


def numeros_antes_do_zero(numeros):
    """Retorna os valores recebidos antes do primeiro zero."""
    resultado = []
    indice = 0
    while indice < len(numeros) and numeros[indice] != 0:
        resultado.append(numeros[indice])
        indice += 1
    return resultado


def main():
    numeros = []
    while True:
        numero = int(input("Digite um número (0 para sair): "))
        if numero == 0:
            break
        numeros.append(numero)
        print(f"Você digitou: {numero}")


if __name__ == "__main__":
    main()

