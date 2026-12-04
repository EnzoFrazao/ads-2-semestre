"""Exercício guiado: parâmetro padrão para arredondamento."""


def media(a, b, casas=2):
    """Calcula a média e arredonda para a quantidade de casas indicada."""
    return round((a + b) / 2, casas)


if __name__ == "__main__":
    print(media(8, 6))
    print(media(8, 5, 1))

