import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { buscarCategoria, buscarProdutoPeloLink } from '../../data/catalogo.js'
import ListaProdutos from '../../components/cartao-produto/ListaProdutos.jsx'
import Galeria from './Galeria.jsx'
import Opcoes from './Opcoes.jsx'
import { registrarProdutoVisto } from '../../seo/analytics.js'
import { useProdutoSelecionado } from './useProdutoSelecionado.js'
import './produto.css'

export default function PaginaProduto() {
  const { link } = useParams()
  const produto = buscarProdutoPeloLink(link)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (produto) registrarProdutoVisto(produto)
  }, [produto])

  if (!produto) {
    return (
      <div className="pagina-produto">
        <h1 className="pagina-produto__titulo">Não encontramos esta página</h1>
        <p>O produto pode ter saído de linha ou o endereço está incompleto.</p>
        <Link className="pagina-produto__voltar" to="/">
          Ver todos os vasos
        </Link>
      </div>
    )
  }

  // A key recomeça as escolhas quando a pessoa passa de um produto para outro
  return <Detalhes key={produto.id} produto={produto} />
}

function Detalhes({ produto }) {
  const selecao = useProdutoSelecionado(produto)
  const categoria = buscarCategoria(produto.categoria)
  const outros = categoria.produtos.filter((item) => item.id !== produto.id).slice(0, 4)

  return (
    <div className="pagina-produto">
      <Link className="pagina-produto__voltar" to={`/?categoria=${categoria.id}`}>
        Voltar para {categoria.nome}
      </Link>

      <div className="pagina-produto__corpo">
        <Galeria
          nome={produto.nome}
          fotos={selecao.fotos}
          atual={selecao.foto}
          aoEscolher={selecao.setFoto}
        />
        <Opcoes produto={produto} selecao={selecao} />
      </div>

      {outros.length > 0 && (
        <section className="pagina-produto__outros" aria-labelledby="outros-titulo">
          <h2 id="outros-titulo">Mais em {categoria.nome}</h2>
          <ListaProdutos produtos={outros} />
        </section>
      )}
    </div>
  )
}
