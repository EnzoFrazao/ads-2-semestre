# Entrega 2 · Design System com Tailwind

Biblioteca de componentes reutilizáveis da disciplina **Desenvolvimento de Interfaces Dinâmicas e
Reativas** (Semana 09): `Button`, `Badge`, `Input`, `Card` e `Alert`, todos estilizados com
**Tailwind CSS 3** e com variações controladas por props.

## O que tem aqui

| Parte | O que foi feito | Onde |
|---|---|---|
| 1. Exercício guiado | Tailwind instalado no projeto Vite. `content` do `tailwind.config.js` aponta para `./index.html` e `./src/**/*.{js,jsx}`; as diretivas `@tailwind` ficam em `src/index.css`, importado no `main.jsx` | `tailwind.config.js`, `postcss.config.js` |
| 2. Mini projeto | `Button` (`variant` e `size`), `Badge` (`color`) e `Input` (`label`, `hint`). O `Card` da semana anterior foi refatorado para classes do Tailwind | `src/components/` |
| 3. Desafio | `Alert` com as variantes `success`, `error` e `warning`, que trocam fundo, borda e cor do texto | `src/components/Alert.jsx` |
| 4. Reflexão | Resposta abaixo | este arquivo |

## Como rodar

```bash
npm install
npm run dev
```

## Reflexão: Tailwind × CSS tradicional na componentização

**Vantagens**
- **Estilo junto do componente.** Ao abrir `Button.jsx` eu vejo markup e aparência no mesmo lugar,
  sem alternar com um `.css` e sem caçar onde uma classe foi definida.
- **Sem conflito de nomes.** Não existe `.card` global que outro componente sobrescreve sem querer.
- **Consistência.** Espaçamentos, cores e tamanhos vêm de uma escala fixa (`p-4`, `text-sm`,
  `indigo-600`), então a interface não vira uma coleção de valores soltos.
- **CSS enxuto em produção.** O Tailwind gera apenas as classes que aparecem em `content`.
- **Variações simples.** Um objeto `variantes` mapeia a prop para as classes.

**Desvantagens**
- **Marcação poluída.** Elementos com muitas classes ficam longos e mais difíceis de ler.
- **Curva de aprendizado.** É preciso decorar o vocabulário das utilitárias.
- **Classes dinâmicas exigem cuidado.** `` `bg-${cor}-500` `` não funciona, porque o Tailwind lê o
  código como texto e não enxerga a classe montada em tempo de execução. Por isso os objetos de
  variantes têm os nomes completos das classes.
- **Repetição.** Sem extrair um componente (como o `Button`), as mesmas classes se repetem pelo projeto.
- **Acoplamento ao framework.** Trocar de biblioteca de estilo depois dá trabalho.

No React as desvantagens diminuem: o componente já é a unidade de reuso, então a lista longa de
classes aparece uma vez só, dentro dele.
