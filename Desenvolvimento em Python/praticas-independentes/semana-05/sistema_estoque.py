"""Sistema de estoque: filtra CSV por categoria e gera relatório."""

import csv


class EstoqueInvalidoError(Exception):
    """Indica produto com quantidade ou preço inválido."""


def ler_produtos(caminho):
    """Lê produtos e converte quantidade/preço para números."""
    produtos = []
    with open(caminho, encoding="utf-8", newline="") as arquivo:
        for linha in csv.DictReader(arquivo):
            quantidade = int(linha["quantidade"])
            preco = float(linha["preco"])
            if quantidade < 0 or preco < 0:
                raise EstoqueInvalidoError(f"produto inválido: {linha['nome']}")
            produtos.append({**linha, "quantidade": quantidade, "preco": preco})
    return produtos


def gerar_relatorio(caminho, categoria, saida):
    """Salva os produtos da categoria e retorna o valor total."""
    try:
        produtos = ler_produtos(caminho)
        filtrados = [produto for produto in produtos if produto["categoria"] == categoria]
        total = sum(produto["quantidade"] * produto["preco"] for produto in filtrados)
        with open(saida, "w", encoding="utf-8") as arquivo:
            arquivo.write(f"Categoria: {categoria}\n")
            for produto in filtrados:
                arquivo.write(f"{produto['nome']}: {produto['quantidade']} x R$ {produto['preco']:.2f}\n")
            arquivo.write(f"Total: R$ {total:.2f}\n")
    except FileNotFoundError:
        print(f"Arquivo não encontrado: {caminho}")
        return 0
    except (KeyError, ValueError, EstoqueInvalidoError) as erro:
        print(f"Erro no estoque: {erro}")
        return 0
    else:
        return total
    finally:
        print("Relatório de estoque encerrado.")


if __name__ == "__main__":
    categoria = input("Categoria: ")
    print(f"Total: R$ {gerar_relatorio('produtos.csv', categoria, 'relatorio_estoque.txt'):.2f}")

