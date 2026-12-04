"""Exercício guiado: exceção personalizada para idade mínima."""


class IdadeInvalidaError(Exception):
    """Indica idade menor que 18 anos."""


def validar_idade(idade):
    """Valida a idade mínima para o cadastro."""
    if idade < 18:
        raise IdadeInvalidaError(f"Idade {idade} é menor que 18.")
    return True


if __name__ == "__main__":
    try:
        validar_idade(int(input("Idade: ")))
    except IdadeInvalidaError as erro:
        print(f"Erro: {erro}")
    else:
        print("Idade válida.")

