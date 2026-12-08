// As três situações que toda tela com API precisa tratar além do sucesso.

export function Carregando({ texto = 'Buscando na Câmara…' }) {
  return (
    <div role="status" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-slate-600">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-emerald-600" aria-hidden="true" />
      {texto}
    </div>
  )
}

export function Erro({ mensagem, aoTentar }) {
  return (
    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800">
      <p className="font-semibold">Não deu para carregar.</p>
      <p className="mt-1 text-sm">{mensagem}</p>
      {aoTentar && (
        <button type="button" onClick={aoTentar} className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800">
          Tentar de novo
        </button>
      )}
    </div>
  )
}

export function Vazio({ titulo, children }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
      <p className="font-semibold text-slate-800">{titulo}</p>
      {children && <div className="mt-1 text-sm">{children}</div>}
    </div>
  )
}
