# Testes

- Teste automatizado: `python -m unittest discover -s "Desenvolvimento em Python/testes" -v`.
- Verificação sintática sem gerar artefatos: `python -c "from pathlib import Path; [compile(p.read_text(encoding='utf-8'), str(p), 'exec') for p in Path('Desenvolvimento em Python').rglob('*.py')]"`.
- Os testes cobrem funções determinísticas, regex, exceções, cópia defensiva, `Counter` e `heapq`.

