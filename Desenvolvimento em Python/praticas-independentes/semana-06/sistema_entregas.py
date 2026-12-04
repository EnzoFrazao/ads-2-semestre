"""Integração de dicionário, Counter e heapq para entregas."""

from collections import Counter
import heapq


def organizar_entregas(entregas):
    """Resume bairros e remove a entrega de maior prioridade."""
    por_bairro = Counter(entrega["bairro"] for entrega in entregas)
    fila = [(entrega["prioridade"], indice, entrega) for indice, entrega in enumerate(entregas)]
    heapq.heapify(fila)
    _, _, urgente = heapq.heappop(fila)
    return por_bairro, urgente


if __name__ == "__main__":
    quantidade = int(input("Quantidade de entregas: "))
    entregas = []
    for indice in range(quantidade):
        entregas.append(
            {
                "nome": input(f"Cliente {indice + 1}: "),
                "bairro": input("Bairro: "),
                "prioridade": int(input("Prioridade (1 urgente, 2 normal): ")),
            }
        )
    bairros, entrega = organizar_entregas(entregas)
    for bairro, total in bairros.items():
        print(f"{bairro}: {total} entrega(s)")
    print(f"Próxima entrega: {entrega['nome']} - {entrega['bairro']}")

