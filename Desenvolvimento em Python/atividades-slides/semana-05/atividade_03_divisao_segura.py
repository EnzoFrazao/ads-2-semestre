"""Exercício guiado: divisão com tratamento de exceções."""


def dividir(a, b):
    """Divide dois valores, deixando os erros para o chamador tratar."""
    return a / b


def main():
    try:
        resultado = dividir(float(input("Digite o primeiro número: ")), float(input("Digite o segundo número: ")))
    except ValueError:
        print("Entrada inválida! Digite apenas números.")
    except ZeroDivisionError:
        print("Não é possível dividir por zero.")
    else:
        print(f"Resultado: {resultado:.2f}")
    finally:
        print("Operação encerrada.")


if __name__ == "__main__":
    main()

