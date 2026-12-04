"""Testes determinísticos das soluções novas do curso."""

import importlib.util
import os
from pathlib import Path
import tempfile
import unittest


ROOT = Path(__file__).parents[1]
os.environ.setdefault("PYTHONDONTWRITEBYTECODE", "1")


def carregar(caminho):
    """Carrega um módulo Python por caminho."""
    caminho = Path(caminho)
    if str(caminho.parent) not in os.sys.path:
        os.sys.path.insert(0, str(caminho.parent))
    especificacao = importlib.util.spec_from_file_location(caminho.stem, caminho)
    modulo = importlib.util.module_from_spec(especificacao)
    especificacao.loader.exec_module(modulo)
    return modulo


class TesteAtividades(unittest.TestCase):
    def test_fundamentos(self):
        imc = carregar(ROOT / "atividades-slides/semana-01/atividade_01_imc.py")
        self.assertAlmostEqual(imc.calcular_imc(80, 2), 20)
        temperatura = carregar(ROOT / "atividades-slides/semana-01/atividade_03_conversor_temperatura.py")
        self.assertEqual(temperatura.converter_temperatura(0), (32, 273.15))

    def test_controle(self):
        academica = carregar(ROOT / "atividades-slides/semana-02/atividade_01_situacao_academica.py")
        self.assertEqual(academica.classificar_nota(8), "Aprovado")
        while_mod = carregar(ROOT / "atividades-slides/semana-02/atividade_04_repeticao_while.py")
        self.assertEqual(while_mod.numeros_antes_do_zero([3, 2, 0, 9]), [3, 2])

    def test_funcoes(self):
        lista = carregar(ROOT / "atividades-slides/semana-03/atividade_04_lista_segura.py")
        original = [7]
        self.assertEqual(lista.adicionar_item(original, 9), [7, 9])
        self.assertEqual(original, [7])
        semana3 = ROOT / "atividades-slides/semana-03"
        calculadora = carregar(semana3 / "calculadora.py")
        self.assertIsNone(calculadora.dividir(1, 0))

    def test_colecoes(self):
        pares = carregar(ROOT / "atividades-slides/semana-04/atividade_02_filtrar_pares.py")
        self.assertEqual(pares.filtrar_pares([1, 2, 4, 5]), [2, 4])
        estatisticas = carregar(ROOT / "atividades-slides/semana-04/atividade_05_estatisticas.py")
        self.assertEqual(estatisticas.estatisticas([7, 9, 8]), (7, 9, 8))

    def test_arquivos_regex_excecoes(self):
        cadastro = carregar(ROOT / "atividades-slides/semana-05/atividade_02_validador_cadastro.py")
        self.assertTrue(cadastro.validar_email("ana@email.com"))
        self.assertFalse(cadastro.validar_cpf("12345678900"))
        idade = carregar(ROOT / "atividades-slides/semana-05/atividade_05_validar_idade.py")
        with self.assertRaises(idade.IdadeInvalidaError):
            idade.validar_idade(17)

    def test_estruturas_avancadas(self):
        fila = carregar(ROOT / "atividades-slides/semana-06/atividade_03_prioridade_medica.py")
        self.assertEqual(fila.proximo_paciente([(3, "Ana"), (1, "Bia")]), (1, "Bia"))
        entregas = carregar(ROOT / "atividades-slides/semana-06/atividade_04_sistema_entregas.py")
        contagem, urgente = entregas.resumir_entregas(
            [{"nome": "Ana", "bairro": "Centro", "prioridade": 2},
             {"nome": "Bia", "bairro": "Centro", "prioridade": 1}]
        )
        self.assertEqual(contagem["Centro"], 2)
        self.assertEqual(urgente["nome"], "Bia")

    def test_praticas_semana_05_e_06(self):
        clientes = carregar(ROOT / "praticas-independentes/semana-05/cadastro_clientes.py")
        with tempfile.TemporaryDirectory() as pasta_temporaria:
            saida = Path(pasta_temporaria) / "clientes_test.json"
            self.assertEqual(len(clientes.converter_csv_para_json(ROOT / "praticas-independentes/semana-05/clientes.csv", saida)[0]), 1)
        chamados = carregar(ROOT / "praticas-independentes/semana-06/sistema_chamados.py")
        self.assertEqual(chamados.organizar_chamados([(3, "normal"), (1, "urgente")]), ["urgente", "normal"])


if __name__ == "__main__":
    unittest.main()

