"""Exercício guiado: conversão de reais para dólares."""

COTACAO_DOLAR = 5.10


def converter_reais_para_dolares(valor_reais, cotacao=COTACAO_DOLAR):
    """Converte reais para dólares usando a cotação informada."""
    if cotacao <= 0:
        raise ValueError("a cotação deve ser positiva")
    return valor_reais / cotacao


def main():
    valor_reais = float(input("Valor em R$: "))
    valor_dolar = converter_reais_para_dolares(valor_reais)
    print(f"R$ {valor_reais:.2f} = US$ {valor_dolar:.2f}")


if __name__ == "__main__":
    main()

