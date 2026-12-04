"""Exercício guiado: contar reclamações com Counter."""

from collections import Counter


def contar_reclamacoes(reclamacoes):
    """Retorna as ocorrências de cada tipo de reclamação."""
    return Counter(reclamacoes)


if __name__ == "__main__":
    quantidade = int(input("Quantas reclamações? "))
    reclamacoes = [input(f"Reclamação {indice + 1}: ") for indice in range(quantidade)]
    for tipo, total in contar_reclamacoes(reclamacoes).items():
        print(f"{tipo}: {total} ocorrência(s)")

