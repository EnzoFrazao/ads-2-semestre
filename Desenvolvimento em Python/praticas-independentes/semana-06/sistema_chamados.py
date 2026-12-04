"""Fila de chamados com prioridade usando heapq."""

import heapq


def organizar_chamados(chamados):
    """Retorna chamados em ordem de prioridade e chegada."""
    fila = [(prioridade, indice, descricao) for indice, (prioridade, descricao) in enumerate(chamados)]
    heapq.heapify(fila)
    return [heapq.heappop(fila)[2] for _ in range(len(fila))]


if __name__ == "__main__":
    quantidade = int(input("Quantidade de chamados: "))
    chamados = []
    for indice in range(quantidade):
        descricao = input(f"Chamado {indice + 1}: ")
        prioridade = int(input("Prioridade (1 urgente, 2 importante, 3 normal): "))
        chamados.append((prioridade, descricao))
    print("Ordem de atendimento:")
    for chamado in organizar_chamados(chamados):
        print(chamado)

