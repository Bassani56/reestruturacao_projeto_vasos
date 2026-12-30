import { Fragment, useEffect, useRef } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { categorias } from '../../data/catalogo.js'
import Foto from '../foto/Foto.jsx'
import ProdutosDaCategoria from './ProdutosDaCategoria.jsx'
import './categorias.css'

export default function Categorias() {
  // A categoria aberta fica no endereço (/?categoria=granito).
  // Assim, ao voltar da página de um produto, ela continua aberta.
  const [parametros, setParametros] = useSearchParams()
  const abertaId = parametros.get('categoria')
  const { key: visita } = useLocation() // muda a cada clique em um link
  const chegouAberta = useRef(Boolean(abertaId))
  const botoes = useRef({})

  // Leva a tela até os produtos da categoria que acabou de abrir
  useEffect(() => {
    if (!abertaId) return
    const semMovimento =
      chegouAberta.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document
      .getElementById(`categoria-${abertaId}`)
      ?.scrollIntoView({ behavior: semMovimento ? 'auto' : 'smooth', block: 'start' })
  }, [abertaId, visita])

  function abrir(id) {
    chegouAberta.current = false
    // manterPosicao: fechar a categoria não leva a página de volta ao topo
    setParametros(id ? { categoria: id } : {}, { replace: true, state: { manterPosicao: true } })
  }

  function fechar() {
    const botao = botoes.current[abertaId]
    abrir(null)
    botao?.focus()
  }

  return (
    <section className="categorias" id="produtos" aria-labelledby="categorias-titulo">
      <div className="categorias__cabecalho">
        <h2 className="categorias__titulo" id="categorias-titulo">
          Nossos vasos
        </h2>
        <p>Escolha uma categoria para ver os modelos, as medidas e os acabamentos.</p>
      </div>

      <div className="categorias__grade">
        {categorias.map((categoria) => {
          const aberta = categoria.id === abertaId
          const total = categoria.produtos.length

          return (
            <Fragment key={categoria.id}>
              <button
                type="button"
                ref={(elemento) => {
                  botoes.current[categoria.id] = elemento
                }}
                className="categoria"
                aria-expanded={aberta}
                aria-controls={`categoria-${categoria.id}`}
                onClick={() => abrir(aberta ? null : categoria.id)}
              >
                <span className="categoria__nome">{categoria.nome}</span>
                <Foto
                  className="categoria__foto"
                  src={categoria.principal.fotos[0]}
                  tamanho="(max-width: 900px) 45vw, 22vw"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="categoria__acao">
                  {aberta ? 'Fechar' : total === 1 ? 'Ver 1 modelo' : `Ver ${total} modelos`}
                </span>
              </button>

              {/* Fica sempre no HTML, só escondido: é por aqui que o Google acha os links dos produtos */}
              <ProdutosDaCategoria categoria={categoria} aberta={aberta} aoFechar={fechar} />
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}
