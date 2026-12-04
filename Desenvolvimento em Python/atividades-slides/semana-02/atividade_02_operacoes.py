"""Exercício guiado: menu de operações com match/case."""


def escolher_operacao(opcao):
    """Retorna a descrição da operação escolhida."""
    match opcao:
        case 1:
            return "Somando..."
        case 2:
            return "Subtraindo..."
        case 3:
            return "Multiplicando..."
        case _:
            return "Opção inválida"


def main():
    opcao = int(input("Escolha (1-3): "))
    print(escolher_operacao(opcao))


if __name__ == "__main__":
    main()

