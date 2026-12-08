import { useState } from 'react'
import { links } from '../../data/links.js'
import { montarMailto, validarContato } from '../../lib/validacao.js'
import Button from '../ui/Button.jsx'

const vazio = { nome: '', email: '', mensagem: '' }

const sociais = [
  { rotulo: 'github', href: links.github },
  { rotulo: 'linkedin', href: links.linkedin },
  { rotulo: 'instagram', href: links.instagram },
  { rotulo: 'email', href: `mailto:${links.email}` },
]

// Formulário controlado: o React guarda o valor de cada campo no estado.
export default function Contato() {
  const [dados, setDados] = useState(vazio)
  const [erros, setErros] = useState({})
  const [enviado, setEnviado] = useState(false)

  function aoDigitar(evento) {
    const { name, value } = evento.target
    setDados((atual) => ({ ...atual, [name]: value }))
    setEnviado(false)
    // O erro do campo some assim que a pessoa corrige.
    if (erros[name]) {
      setErros((atual) => {
        const resto = { ...atual }
        delete resto[name]
        return resto
      })
    }
  }

  function aoEnviar(evento) {
    evento.preventDefault()
    const encontrados = validarContato(dados)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return

    // Sem backend: abre o programa de e-mail com a mensagem pronta.
    window.location.href = montarMailto(dados, links.email)
    setDados(vazio)
    setEnviado(true)
  }

  return (
    <section id="contato" className="relative py-28">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p className="mb-4 font-mono text-xs tracking-widest text-neon">06. contato</p>
        <h2 className="mb-6 font-display text-[clamp(2rem,5vw,3rem)] font-bold text-fg">
          vamos construir algo <span className="text-neon [text-shadow:0_0_30px_#00ff8766]">juntos</span>
        </h2>
        <p className="mb-10 text-base leading-relaxed text-fg-dim">
          Aberto a oportunidades, projetos freelance e colaborações. Se você tem uma ideia interessante, vamos
          conversar.
        </p>

        <form onSubmit={aoEnviar} noValidate className="mb-12 space-y-5 text-left">
          <Campo rotulo="nome" nome="nome" valor={dados.nome} erro={erros.nome} onChange={aoDigitar} />
          <Campo rotulo="e-mail" nome="email" tipo="email" valor={dados.email} erro={erros.email} onChange={aoDigitar} />
          <Campo
            rotulo="mensagem"
            nome="mensagem"
            multilinha
            valor={dados.mensagem}
            erro={erros.mensagem}
            onChange={aoDigitar}
          />
          <Button type="submit" className="w-full sm:w-auto">
            enviar mensagem ✉
          </Button>
          {enviado && (
            <p role="status" className="font-mono text-sm text-neon">
              Abrimos seu programa de e-mail com a mensagem pronta.
            </p>
          )}
        </form>

        <ul className="flex flex-wrap justify-center gap-8">
          {sociais.map((social) => (
            <li key={social.rotulo}>
              <a
                href={social.href}
                {...(social.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="font-mono text-xs text-muted transition-colors duration-200 hover:text-neon"
              >
                {social.rotulo}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Campo({ rotulo, nome, tipo = 'text', multilinha = false, valor, erro, onChange }) {
  const idErro = `erro-${nome}`
  const classes = `w-full rounded-sm border bg-card px-4 py-3 font-body text-sm text-fg placeholder:text-muted focus:outline-none focus:ring-1 transition-colors ${
    erro ? 'border-red-500 focus:ring-red-500' : 'border-borda focus:border-neon focus:ring-neon'
  }`
  const comuns = {
    id: nome,
    name: nome,
    value: valor,
    onChange,
    className: classes,
    'aria-invalid': Boolean(erro),
    'aria-describedby': erro ? idErro : undefined,
  }

  return (
    <div>
      <label htmlFor={nome} className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-fg-dim">
        {rotulo}
      </label>
      {multilinha ? <textarea rows={5} {...comuns} /> : <input type={tipo} {...comuns} />}
      {erro && (
        <p id={idErro} className="mt-1.5 font-mono text-xs text-red-400">
          {erro}
        </p>
      )}
    </div>
  )
}
