"""Exercício guiado: função de saudação."""


def saudar(nome):
    """Monta uma saudação reaproveitável."""
    return f"Olá, {nome}!"


if __name__ == "__main__":
    print(saudar(input("Nome: ")))

