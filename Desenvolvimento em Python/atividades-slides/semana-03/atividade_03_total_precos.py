"""Exercício guiado: total variável com *args."""


def total(*precos, desc=0):
    """Calcula o total dos preços aplicando desconto percentual."""
    if not 0 <= desc <= 100:
        raise ValueError("o desconto deve estar entre 0 e 100")
    return sum(precos) * (1 - desc / 100)


if __name__ == "__main__":
    print(total(10, 25.5, 7))
    print(total(10, 25.5, 7, desc=10))

