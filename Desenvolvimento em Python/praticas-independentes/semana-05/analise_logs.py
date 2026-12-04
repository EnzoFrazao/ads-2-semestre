"""Análise de logs: extrai IPs, datas e erros e gera resumo."""

import json
import re

PADRAO_IP = re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b")
PADRAO_DATA = re.compile(r"\b\d{4}-\d{2}-\d{2}\b")


class LogInvalidoError(Exception):
    """Indica linha de log sem IP ou data reconhecível."""


def resumir_logs(linhas):
    """Retorna IPs, datas e quantidade de linhas de erro."""
    ips, datas, erros = [], [], 0
    for linha in linhas:
        ip = PADRAO_IP.search(linha)
        data = PADRAO_DATA.search(linha)
        if not ip or not data:
            raise LogInvalidoError(f"linha sem IP/data: {linha.strip()}")
        ips.append(ip.group())
        datas.append(data.group())
        erros += " ERROR " in f" {linha.upper()} "
    return {"ips": ips, "datas": datas, "erros": erros, "linhas": len(linhas)}


def analisar_arquivo(entrada, saida):
    """Lê o log e grava o resumo em JSON."""
    try:
        with open(entrada, encoding="utf-8") as arquivo:
            resumo = resumir_logs(arquivo.readlines())
        with open(saida, "w", encoding="utf-8") as arquivo:
            json.dump(resumo, arquivo, ensure_ascii=False, indent=2)
    except FileNotFoundError:
        print(f"Arquivo não encontrado: {entrada}")
        return None
    except LogInvalidoError as erro:
        print(f"Log inválido: {erro}")
        return None
    else:
        return resumo
    finally:
        print("Análise de log encerrada.")


if __name__ == "__main__":
    resultado = analisar_arquivo("sistema.log", "resumo_logs.json")
    if resultado:
        print(f"Linhas analisadas: {resultado['linhas']}")

