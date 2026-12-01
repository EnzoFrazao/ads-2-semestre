// Telas de feedback para cada estado da requisição que não é "sucesso".
export function Carregando() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-12 text-slate-500">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
      <p>Buscando Pokémon...</p>
    </div>
  )
}

export function Erro({ mensagem, onTentarNovamente }) {
  return (
    <div role="alert" className="mx-auto max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center">
      <p className="text-3xl">⚠️</p>
      <h2 className="mt-2 font-semibold text-red-800">Não foi possível buscar</h2>
      <p className="mt-1 text-sm text-red-700">{mensagem}</p>
      <button
        onClick={onTentarNovamente}
        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
      >
        Tentar novamente
      </button>
    </div>
  )
}

export function NaoEncontrado({ termo, onLimpar }) {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center">
      <p className="text-4xl">🔍</p>
      <h2 className="mt-2 font-semibold text-slate-900">Pokémon não encontrado</h2>
      <p className="mt-1 text-sm text-slate-500">
        Não achamos nada para <strong>"{termo}"</strong>. Confira a grafia ou tente um número, como 25.
      </p>
      <button
        onClick={onLimpar}
        className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Limpar busca
      </button>
    </div>
  )
}
