"""Validação de telefone, data e CEP com regex."""

import re

PADROES = {
    "telefone": re.compile(r"^\(\d{2}\)\s?\d{4,5}-\d{4}$"),
    "data": re.compile(r"^\d{2}/\d{2}/\d{4}$"),
    "cep": re.compile(r"^\d{5}-\d{3}$"),
}


class FormularioInvalidoError(Exception):
    """Indica campo de formulário fora do padrão."""


def validar_formulario(telefone, data, cep):
    """Retorna os campos quando todos os formatos são válidos."""
    campos = {"telefone": telefone, "data": data, "cep": cep}
    for nome, valor in campos.items():
        if not PADROES[nome].fullmatch(valor):
            raise FormularioInvalidoError(f"{nome} inválido: {valor}")
    return campos


if __name__ == "__main__":
    try:
        dados = validar_formulario(input("Telefone: "), input("Data (dd/mm/aaaa): "), input("CEP: "))
    except FormularioInvalidoError as erro:
        print(f"Erro: {erro}")
    else:
        print(f"Formulário válido: {dados}")

