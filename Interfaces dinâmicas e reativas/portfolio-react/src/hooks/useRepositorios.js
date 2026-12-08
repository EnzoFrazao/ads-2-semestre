import { useEffect, useState } from 'react'
import { buscarRepositorios } from '../services/github.js'

// Busca os repositórios e expõe os 4 estados da tela: carregando, erro, vazio e sucesso.
export function useRepositorios() {
  const [status, setStatus] = useState('carregando')
  const [repos, setRepos] = useState([])
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controle = new AbortController()

    buscarRepositorios(controle.signal)
      .then((lista) => {
        setRepos(lista)
        setStatus(lista.length === 0 ? 'vazio' : 'sucesso')
      })
      .catch((e) => {
        // Cancelado pelo cleanup: o componente saiu da tela ou a busca foi refeita.
        if (e.name === 'AbortError') return
        setErro(e instanceof TypeError ? 'Sem conexão com a API do GitHub.' : e.message)
        setStatus('erro')
      })

    // Cleanup: cancela a requisição pendente.
    return () => controle.abort()
  }, [tentativa])

  // O estado volta para "carregando" no próprio clique; o efeito refaz a busca.
  function tentarDeNovo() {
    setStatus('carregando')
    setErro(null)
    setTentativa((n) => n + 1)
  }

  return { status, repos, erro, tentarDeNovo }
}
