"""Operações básicas usadas pela atividade de importação."""


def somar(a, b):
    """Soma dois valores."""
    return a + b


def multiplicar(a, b):
    """Multiplica dois valores."""
    return a * b


def dividir(a, b):
    """Divide dois valores e retorna None quando o divisor é zero."""
    if b == 0:
        return None
    return a / b

