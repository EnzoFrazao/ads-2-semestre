import { useCallback, useEffect, useState } from 'react'

// Busca dados quando `chave` muda e cancela a busca antiga (AbortController).
// O "carregando" não é um estado à parte: está carregando enquanto o resultado
// guardado ainda for de outra chave. Assim o efeito só chama setState depois da resposta.
export function useCarregar(chave, carregar) {
  const [resultado, setResultado] = useState({ chave: null, dados: null, erro: null })
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    if (chave == null) return undefined
    const controle = new AbortController()
    carregar(controle.signal)
      .then((dados) => setResultado({ chave, dados, erro: null }))
      .catch((erro) => {
        if (erro.name === 'AbortError') return
        const mensagem = erro instanceof TypeError ? 'Sem conexão com a Câmara. Confira a internet.' : erro.message
        setResultado({ chave, dados: null, erro: mensagem })
      })
    return () => controle.abort()
  }, [chave, carregar, tentativa])

  const tentarDeNovo = useCallback(() => {
    setResultado({ chave: null, dados: null, erro: null })
    setTentativa((t) => t + 1)
  }, [])

  const atual = resultado.chave === chave
  return {
    carregando: chave != null && !atual,
    dados: atual ? resultado.dados : null,
    erro: atual ? resultado.erro : null,
    tentarDeNovo,
  }
}
