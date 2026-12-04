"""Exercício guiado: adicionar item sem mutar a lista original."""


def adicionar_item(lista, item):
    """Retorna uma cópia da lista com o item acrescentado."""
    nova_lista = lista[:]
    nova_lista.append(item)
    return nova_lista


if __name__ == "__main__":
    notas = [7]
    print(adicionar_item(notas, 9))
    print(notas)

