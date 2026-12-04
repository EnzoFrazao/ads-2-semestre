"""Cadastro de clientes: CSV -> JSON com validação e exceções."""

import csv
import json
import re

EMAIL = re.compile(r"^[\w.-]+@[\w.-]+\.\w+$")
CPF = re.compile(r"^\d{3}\.\d{3}\.\d{3}-\d{2}$")


class RegistroInvalidoError(Exception):
    """Indica registro de cliente inválido."""


def validar_cliente(cliente):
    """Valida os campos mínimos de um cliente."""
    if not EMAIL.fullmatch(cliente["email"]):
        raise RegistroInvalidoError("e-mail inválido")
    if not CPF.fullmatch(cliente["cpf"]):
        raise RegistroInvalidoError("CPF inválido")
    return cliente


def converter_csv_para_json(entrada, saida):
    """Valida clientes do CSV e grava apenas os válidos no JSON."""
    validos = []
    invalidos = []
    try:
        with open(entrada, encoding="utf-8", newline="") as arquivo:
            for numero, cliente in enumerate(csv.DictReader(arquivo), start=2):
                try:
                    validos.append(validar_cliente(cliente))
                except (KeyError, RegistroInvalidoError) as erro:
                    invalidos.append({"linha": numero, "erro": str(erro)})
        with open(saida, "w", encoding="utf-8") as arquivo:
            json.dump(validos, arquivo, ensure_ascii=False, indent=2)
    except FileNotFoundError as erro:
        raise RegistroInvalidoError(f"arquivo não encontrado: {erro.filename}") from erro
    else:
        return validos, invalidos
    finally:
        print(f"Processamento finalizado: {entrada}")


if __name__ == "__main__":
    clientes, erros = converter_csv_para_json("clientes.csv", "clientes_validos.json")
    print(f"Clientes válidos: {len(clientes)} | inválidos: {len(erros)}")

