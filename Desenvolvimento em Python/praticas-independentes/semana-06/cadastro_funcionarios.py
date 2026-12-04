"""Cadastro de funcionários indexado pelo nome."""


def cadastrar_funcionarios(registros):
    """Cria um dicionário de funcionários por nome único."""
    return {registro["nome"]: registro for registro in registros}


def consultar_funcionario(cadastro, nome):
    """Consulta cargo e salário pelo nome."""
    return cadastro.get(nome)


if __name__ == "__main__":
    quantidade = int(input("Quantidade de funcionários: "))
    registros = []
    for indice in range(quantidade):
        registros.append(
            {
                "nome": input(f"Nome {indice + 1}: "),
                "cargo": input("Cargo: "),
                "salario": float(input("Salário: R$ ")),
            }
        )
    cadastro = cadastrar_funcionarios(registros)
    funcionario = consultar_funcionario(cadastro, input("Nome para consultar: "))
    if funcionario:
        print(f"Cargo: {funcionario['cargo']} | Salário: R$ {funcionario['salario']:.2f}")
    else:
        print("Funcionário não encontrado.")

