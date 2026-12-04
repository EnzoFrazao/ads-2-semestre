"""Exercício guiado: validar e-mail e CPF com regex."""

import re

PADRAO_EMAIL = r"^[\w.-]+@[\w.-]+\.\w+$"
PADRAO_CPF = r"^\d{3}\.\d{3}\.\d{3}-\d{2}$"


def validar_email(email):
    """Indica se o e-mail segue o formato básico esperado."""
    return bool(re.fullmatch(PADRAO_EMAIL, email))


def validar_cpf(cpf):
    """Indica se o CPF está no formato pontuado."""
    return bool(re.fullmatch(PADRAO_CPF, cpf))


if __name__ == "__main__":
    for email in ["ana@email.com", "invalido"]:
        print(f"{email}: {'válido' if validar_email(email) else 'inválido'}")
    for cpf in ["123.456.789-00", "12345678900"]:
        print(f"{cpf}: {'válido' if validar_cpf(cpf) else 'inválido'}")

