import ListaProdutos from '../cartao-produto/ListaProdutos.jsx'

export default function ProdutosDaCategoria({ categoria, aberta, aoFechar }) {
  const idTitulo = `titulo-${categoria.id}`

  return (
    <div
      id={`categoria-${categoria.id}`}
      className="painel"
      role="region"
      aria-labelledby={idTitulo}
      hidden={!aberta}
    >
      <div className="painel__topo">
        <div>
          <h3 className="painel__titulo" id={idTitulo}>
            {categoria.nome}
          </h3>
          <p>{categoria.descricao}</p>
        </div>
        <button type="button" className="painel__fechar" onClick={aoFechar}>
          Fechar
        </button>
      </div>

      <ListaProdutos produtos={categoria.produtos} />
    </div>
  )
}
