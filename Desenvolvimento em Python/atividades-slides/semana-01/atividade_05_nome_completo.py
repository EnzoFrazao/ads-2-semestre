"""Exercício guiado: normalização de nome e iniciais."""


def formatar_nome(primeiro_nome, sobrenome):
    """Retorna o nome formatado e as iniciais."""
    nome = primeiro_nome.strip().capitalize()
    sobrenome = sobrenome.strip().capitalize()
    if not nome or not sobrenome:
        raise ValueError("nome e sobrenome são obrigatórios")
    return f"{nome} {sobrenome}", f"{nome[0]}.{sobrenome[0]}."


def main():
    nome, iniciais = formatar_nome(input("Primeiro nome: "), input("Sobrenome: "))
    print(f"Nome formatado: {nome}")
    print(f"Iniciais: {iniciais}")


if __name__ == "__main__":
    main()

