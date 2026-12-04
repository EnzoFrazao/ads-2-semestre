"""Exercício guiado: fila de atendimento com heapq."""

import heapq


def proximo_paciente(pacientes):
    """Retorna o paciente de menor prioridade numérica."""
    fila = list(pacientes)
    heapq.heapify(fila)
    return heapq.heappop(fila)


if __name__ == "__main__":
    fila = []
    for indice in range(3):
        nome = input(f"Nome do paciente {indice + 1}: ")
        prioridade = int(input("Prioridade (1=Emergência, 2=Urgência, 3=Comum): "))
        heapq.heappush(fila, (prioridade, nome))
    prioridade, nome = heapq.heappop(fila)
    print(f"Prioridade: {prioridade} - Paciente: {nome}")

