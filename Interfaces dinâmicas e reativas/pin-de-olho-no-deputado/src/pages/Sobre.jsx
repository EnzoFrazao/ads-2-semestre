export default function Sobre() {
  return (
    <article className="max-w-2xl space-y-4 text-slate-700">
      <h1 className="text-2xl font-extrabold text-slate-900">Sobre os dados</h1>
      <p>
        Cada deputado federal tem uma <strong>cota para o exercício da atividade parlamentar</strong>: um valor mensal para
        pagar passagens, combustível, escritório, telefone e divulgação do mandato. O valor muda conforme o estado, porque a
        passagem até Brasília custa diferente. Tudo o que é reembolsado vira dado público.
      </p>
      <h2 className="pt-2 text-lg font-bold text-slate-900">De onde vem</h2>
      <p>
        Da API de Dados Abertos da Câmara dos Deputados (dadosabertos.camara.leg.br), consultada direto do navegador, sem
        servidor no meio. A lista mostra os deputados em exercício hoje.
      </p>
      <h2 className="pt-2 text-lg font-bold text-slate-900">Como somamos</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Valor de cada despesa = valor do documento menos a glosa (a parte que a Câmara recusou pagar).</li>
        <li>Passagens com valor negativo são créditos de bilhete cancelado ou remarcado e descontam do total.</li>
        <li>A média do estado usa os deputados em exercício hoje que tiveram gasto no ano escolhido.</li>
      </ul>
      <h2 className="pt-2 text-lg font-bold text-slate-900">Limites</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>A Câmara publica as notas com atraso, então o mês atual costuma vir incompleto.</li>
        <li>Gastar mais não quer dizer gastar errado: quem mora longe de Brasília gasta mais com passagem.</li>
        <li>Quem assumiu o mandato no meio do ano tem menos meses de gasto.</li>
        <li>Os números aqui são para conferência e estudo. A fonte oficial é o site da Câmara.</li>
      </ul>
    </article>
  )
}
