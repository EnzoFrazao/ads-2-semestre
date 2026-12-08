// Cabeçalho padrão das seções: "02." + título + linha; children é o texto de apoio.
export default function TituloSecao({ numero, titulo, children }) {
  return (
    <div className="mb-16">
      <div className="mb-4 flex items-center gap-4">
        <span className="font-mono text-xs tracking-widest text-neon">{numero}</span>
        <h2 className="font-display text-3xl font-bold text-fg md:text-4xl">{titulo}</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-borda to-transparent" />
      </div>
      {children && <p className="max-w-lg text-sm text-fg-dim">{children}</p>}
    </div>
  )
}
