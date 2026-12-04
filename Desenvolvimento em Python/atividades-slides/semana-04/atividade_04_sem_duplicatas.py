"""Exercício guiado: criar conjunto sem duplicatas."""


def resumir_palavras(palavras):
    """Retorna quantidade digitada, quantidade única e palavras ordenadas."""
    unicas = set(palavras)
    return len(palavras), len(unicas), sorted(unicas)


if __name__ == "__main__":
    palavras = input("Palavras separadas por espaço: ").split()
    digitadas, unicas, ordenadas = resumir_palavras(palavras)
    print(f"Digitadas: {digitadas}")
    print(f"Únicas: {unicas}")
    print(f"{ordenadas}")

