"""Exercício guiado: contar palavras em um arquivo de texto."""


def contar_palavras(caminho):
    """Retorna total e quantidade de palavras únicas."""
    with open(caminho, encoding="utf-8") as arquivo:
        palavras = arquivo.read().split()
    return len(palavras), len(set(palavras))


def main():
    try:
        total, unicas = contar_palavras(input("Arquivo: "))
    except FileNotFoundError:
        print("Arquivo não encontrado.")
    else:
        print(f"Total de palavras: {total}")
        print(f"Palavras únicas: {unicas}")


if __name__ == "__main__":
    main()

