import Pokebola from './Pokebola'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/60 py-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
      <Pokebola className="mx-auto mb-2 h-5 w-5 text-slate-400" />
      Projeto parcial · Interfaces Dinâmicas e Reativas · Dados da{' '}
      <a href="https://pokeapi.co/" className="font-medium underline underline-offset-2 hover:text-indigo-600 dark:hover:text-indigo-400" target="_blank" rel="noreferrer">
        PokéAPI
      </a>
    </footer>
  )
}

export default Footer
