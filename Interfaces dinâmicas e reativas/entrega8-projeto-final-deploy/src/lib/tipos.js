// Aparência de cada tipo de Pokémon (cores do Tailwind, com variação para o tema escuro).
// Os nomes de classe ficam completos, e não montados com template literal, para o Tailwind
// conseguir enxergá-los no código e gerar o CSS.
export const TIPOS = {
  normal: {
    nome: 'Normal',
    selo: 'bg-stone-100 text-stone-800 dark:bg-stone-500/20 dark:text-stone-200',
    fundo: 'from-stone-200 to-stone-50 dark:from-stone-500/30 dark:to-transparent',
    barra: 'bg-stone-500',
  },
  fire: {
    nome: 'Fogo',
    selo: 'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-200',
    fundo: 'from-orange-200 to-orange-50 dark:from-orange-500/30 dark:to-transparent',
    barra: 'bg-orange-500',
  },
  water: {
    nome: 'Água',
    selo: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200',
    fundo: 'from-sky-200 to-sky-50 dark:from-sky-500/30 dark:to-transparent',
    barra: 'bg-sky-500',
  },
  electric: {
    nome: 'Elétrico',
    selo: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-200',
    fundo: 'from-yellow-200 to-yellow-50 dark:from-yellow-500/30 dark:to-transparent',
    barra: 'bg-yellow-500',
  },
  grass: {
    nome: 'Planta',
    selo: 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-200',
    fundo: 'from-green-200 to-green-50 dark:from-green-500/30 dark:to-transparent',
    barra: 'bg-green-500',
  },
  ice: {
    nome: 'Gelo',
    selo: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-500/20 dark:text-cyan-200',
    fundo: 'from-cyan-200 to-cyan-50 dark:from-cyan-500/30 dark:to-transparent',
    barra: 'bg-cyan-500',
  },
  fighting: {
    nome: 'Lutador',
    selo: 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-200',
    fundo: 'from-red-200 to-red-50 dark:from-red-500/30 dark:to-transparent',
    barra: 'bg-red-500',
  },
  poison: {
    nome: 'Veneno',
    selo: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-500/20 dark:text-fuchsia-200',
    fundo: 'from-fuchsia-200 to-fuchsia-50 dark:from-fuchsia-500/30 dark:to-transparent',
    barra: 'bg-fuchsia-500',
  },
  ground: {
    nome: 'Terra',
    selo: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200',
    fundo: 'from-amber-200 to-amber-50 dark:from-amber-500/30 dark:to-transparent',
    barra: 'bg-amber-500',
  },
  flying: {
    nome: 'Voador',
    selo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200',
    fundo: 'from-indigo-200 to-indigo-50 dark:from-indigo-500/30 dark:to-transparent',
    barra: 'bg-indigo-500',
  },
  psychic: {
    nome: 'Psíquico',
    selo: 'bg-pink-100 text-pink-800 dark:bg-pink-500/20 dark:text-pink-200',
    fundo: 'from-pink-200 to-pink-50 dark:from-pink-500/30 dark:to-transparent',
    barra: 'bg-pink-500',
  },
  bug: {
    nome: 'Inseto',
    selo: 'bg-lime-100 text-lime-800 dark:bg-lime-500/20 dark:text-lime-200',
    fundo: 'from-lime-200 to-lime-50 dark:from-lime-500/30 dark:to-transparent',
    barra: 'bg-lime-500',
  },
  rock: {
    nome: 'Pedra',
    selo: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-200',
    fundo: 'from-yellow-200 to-yellow-50 dark:from-yellow-500/30 dark:to-transparent',
    barra: 'bg-yellow-500',
  },
  ghost: {
    nome: 'Fantasma',
    selo: 'bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-200',
    fundo: 'from-purple-200 to-purple-50 dark:from-purple-500/30 dark:to-transparent',
    barra: 'bg-purple-500',
  },
  dragon: {
    nome: 'Dragão',
    selo: 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200',
    fundo: 'from-blue-200 to-blue-50 dark:from-blue-500/30 dark:to-transparent',
    barra: 'bg-blue-500',
  },
  dark: {
    nome: 'Sombrio',
    selo: 'bg-slate-100 text-slate-800 dark:bg-slate-500/20 dark:text-slate-200',
    fundo: 'from-slate-200 to-slate-50 dark:from-slate-500/30 dark:to-transparent',
    barra: 'bg-slate-500',
  },
  steel: {
    nome: 'Aço',
    selo: 'bg-zinc-100 text-zinc-800 dark:bg-zinc-500/20 dark:text-zinc-200',
    fundo: 'from-zinc-200 to-zinc-50 dark:from-zinc-500/30 dark:to-transparent',
    barra: 'bg-zinc-500',
  },
  fairy: {
    nome: 'Fada',
    selo: 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200',
    fundo: 'from-rose-200 to-rose-50 dark:from-rose-500/30 dark:to-transparent',
    barra: 'bg-rose-500',
  },
}

export function estiloTipo(tipo) {
  return TIPOS[tipo] ?? TIPOS.normal
}

const STATS = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Ataque esp.',
  'special-defense': 'Defesa esp.',
  speed: 'Velocidade',
}

export function traduzirStat(nome) {
  return STATS[nome] ?? nome
}
