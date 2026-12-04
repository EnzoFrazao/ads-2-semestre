"""Exercício guiado: classificação de situação acadêmica."""


def classificar_nota(nota):
    """Classifica uma nota como aprovado, recuperação ou reprovado."""
    if nota >= 7:
        return "Aprovado"
    if nota >= 5:
        return "Recuperação"
    return "Reprovado"


def main():
    nota = float(input("Digite a nota: "))
    print(classificar_nota(nota))


if __name__ == "__main__":
    main()

