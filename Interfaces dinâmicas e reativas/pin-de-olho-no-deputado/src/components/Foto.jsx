import { useState } from 'react'

// Foto oficial do deputado; se a imagem falhar, mostra as iniciais.
export default function Foto({ src, nome, tamanho = 'h-14 w-14' }) {
  const [falhou, setFalhou] = useState(false)
  const iniciais = nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')

  if (!src || falhou) {
    return (
      <span className={`${tamanho} grid shrink-0 place-items-center rounded-full bg-slate-200 font-bold text-slate-600`} aria-hidden="true">
        {iniciais}
      </span>
    )
  }
  return <img src={src} alt="" loading="lazy" onError={() => setFalhou(true)} className={`${tamanho} shrink-0 rounded-full bg-slate-200 object-cover object-top`} />
}
