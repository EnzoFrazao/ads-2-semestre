"""Processador de notas CSV com média e tratamento de erros."""

import csv


class NotaInvalidaError(Exception):
    """Indica nota fora do intervalo de 0 a 10."""


def calcular_media(notas):
    """Calcula a média e valida o intervalo das notas."""
    valores = [float(nota) for nota in notas]
    if not valores or any(nota < 0 or nota > 10 for nota in valores):
        raise NotaInvalidaError("notas devem estar entre 0 e 10")
    return sum(valores) / len(valores)


def processar_notas(caminho):
    """Lê colunas `nome` e `notas` separadas por ponto e vírgula."""
    relatorio = []
    try:
        with open(caminho, encoding="utf-8", newline="") as arquivo:
            for linha in csv.DictReader(arquivo, delimiter=";"):
                notas = linha["notas"].split(",")
                relatorio.append((linha["nome"], calcular_media(notas)))
    except FileNotFoundError:
        print(f"Arquivo não encontrado: {caminho}")
        return []
    except (KeyError, ValueError, NotaInvalidaError) as erro:
        print(f"Erro ao processar notas: {erro}")
        return []
    else:
        return relatorio
    finally:
        print("Processamento de notas encerrado.")


if __name__ == "__main__":
    for nome, media in processar_notas("notas.csv"):
        print(f"{nome}: média {media:.2f}")

