"""Exercício guiado: calculadora de IMC."""


def calcular_imc(peso, altura):
    """Calcula o índice de massa corporal."""
    if peso <= 0 or altura <= 0:
        raise ValueError("peso e altura devem ser positivos")
    return peso / altura**2


def main():
    peso = float(input("Peso (kg): "))
    altura = float(input("Altura (m): "))
    print(f"Seu IMC é {calcular_imc(peso, altura):.2f}")


if __name__ == "__main__":
    main()

