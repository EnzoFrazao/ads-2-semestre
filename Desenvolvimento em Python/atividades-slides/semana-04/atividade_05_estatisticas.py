"""Exercício guiado: tupla com mínimo, máximo e média."""


def estatisticas(notas):
    """Retorna mínimo, máximo e média em uma tupla imutável."""
    if not notas:
        raise ValueError("informe ao menos uma nota")
    return min(notas), max(notas), sum(notas) / len(notas)


if __name__ == "__main__":
    notas = [float(valor) for valor in input("Notas separadas por espaço: ").split()]
    minimo, maximo, media = estatisticas(notas)
    print(f"Mínimo: {minimo}")
    print(f"Máximo: {maximo}")
    print(f"Média: {media:.2f}")

