"""Exercício guiado: ler CSV e filtrar produtos por preço."""

import csv


def filtrar_produtos(caminho, preco_minimo):
    """Retorna produtos cujo preço é maior ou igual ao limite."""
    produtos = []
    with open(caminho, encoding="utf-8") as arquivo:
        for linha in csv.DictReader(arquivo):
            preco = float(linha["preco"])
            if preco >= preco_minimo:
                produtos.append((linha["nome"], preco))
    return produtos


def main():
    try:
        produtos = filtrar_produtos(input("CSV: "), float(input("Preço mínimo: ")))
    except FileNotFoundError:
        print("Arquivo CSV não encontrado.")
    except KeyError:
        print("Coluna 'preco' não encontrada no CSV.")
    except ValueError:
        print("Valor de preço inválido.")
    else:
        for nome, preco in produtos:
            print(f"{nome}: R$ {preco:.2f}")


if __name__ == "__main__":
    main()

