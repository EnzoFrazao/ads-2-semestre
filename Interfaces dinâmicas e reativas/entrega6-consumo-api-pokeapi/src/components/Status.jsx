// Telas de feedback para cada estado da requisição que não é "sucesso".
export function Carregando() {
  return (
    <div role="status" className="mx-auto max-w-sm overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10 ring-1 ring-slate-200">
      <div className="flex h-64 items-center justify-center bg-gradient-to-b from-slate-100 to-white">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
      </div>
      <div className="space-y-3 p-6">
        <div className="h-7 w-2/3 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-4 w-1/3 animate-pulse rounded-lg bg-slate-100" />
        <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
        <p className="text-center text-sm text-slate-500">Buscando Pokémon...</p>
      </div>
    </div>
  )
}

export function Erro({ mensagem, onTentarNovamente }) {
  return (
    <div role="alert" className="mx-auto max-w-md animate-fade-up rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
      <p className="text-4xl" aria-hidden="true">⚠️</p>
      <h2 className="mt-3 text-lg font-bold text-red-900">Não foi possível buscar</h2>
      <p className="mt-1 text-sm text-red-700">{mensagem}</p>
      <button
        onClick={onTentarNovamente}
        className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-red-600/30 transition hover:bg-red-700 active:scale-95"
      >
        Tentar novamente
      </button>
    </div>
  )
}

export function NaoEncontrado({ termo, onLimpar }) {
  return (
    <div className="mx-auto max-w-md animate-fade-up rounded-3xl bg-white p-8 text-center shadow-xl shadow-slate-900/5 ring-1 ring-slate-200">
      <p className="text-5xl" aria-hidden="true">🔍</p>
      <h2 className="mt-3 text-lg font-bold text-slate-900">Pokémon não encontrado</h2>
      <p className="mt-1 text-sm text-slate-500">
        Não achamos nada para <strong className="text-slate-800">"{termo}"</strong>. Confira a grafia ou tente um
        número, como 25.
      </p>
      <button
        onClick={onLimpar}
        className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700 active:scale-95"
      >
        Limpar busca
      </button>
    </div>
  )
}
