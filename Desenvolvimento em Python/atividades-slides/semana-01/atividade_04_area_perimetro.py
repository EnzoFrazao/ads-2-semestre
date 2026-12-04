"""Exercício guiado: área e perímetro de um retângulo."""


def calcular_retangulo(largura, comprimento):
    """Retorna área e perímetro do retângulo."""
    if largura < 0 or comprimento < 0:
        raise ValueError("as medidas não podem ser negativas")
    area = largura * comprimento
    perimetro = 2 * (largura + comprimento)
    return area, perimetro


def main():
    largura = float(input("Largura (m): "))
    comprimento = float(input("Comprimento (m): "))
    area, perimetro = calcular_retangulo(largura, comprimento)
    print(f"Área: {area:.2f} m² | Perímetro: {perimetro:.2f} m")


if __name__ == "__main__":
    main()

