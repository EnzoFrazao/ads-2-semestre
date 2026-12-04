"""Exercício guiado: integrar dicionário, Counter e heapq."""

from collections import Counter
import heapq


def resumir_entregas(entregas):
    """Retorna contagem por bairro e a entrega mais urgente."""
    contagem = Counter(entrega["bairro"] for entrega in entregas)
    fila = [(entrega["prioridade"], indice, entrega) for indice, entrega in enumerate(entregas)]
    heapq.heapify(fila)
    _, _, mais_urgente = heapq.heappop(fila)
    return contagem, mais_urgente


if __name__ == "__main__":
    entregas = []
    for indice in range(5):
        entregas.append(
            {
                "nome": input(f"Cliente {indice + 1}: "),
                "bairro": input("Bairro: "),
                "prioridade": int(input("Prioridade (1=Urgente, 2=Normal): ")),
            }
        )
    contagem, entrega = resumir_entregas(entregas)
    print("\nQuantidade de entregas por bairro:")
    for bairro, total in contagem.items():
        print(f"{bairro}: {total} entrega(s)")
    print("\nEntrega mais urgente:")
    print(f"Cliente: {entrega['nome']}")
    print(f"Bairro: {entrega['bairro']}")
    print(f"Prioridade: {entrega['prioridade']}")

