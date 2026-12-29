import { useRef, useState } from 'react'
import { linkWhatsApp } from '../../data/contato.js'
import { destaque, lancamentos } from '../../data/lancamentos.js'
import VideoDestaque from './VideoDestaque.jsx'
import './lancamentos.css'

export default function Lancamentos() {
  const [aberto, setAberto] = useState(null)
  const [foto, setFoto] = useState(null)
  const janela = useRef(null)

  function abrir(item) {
    setAberto(item)
    setFoto(item.fotos[0])
    janela.current.showModal()
  }

  if (lancamentos.length === 0 && !destaque) return null

  return (
    <section className="lancamentos" id="lancamentos" aria-labelledby="lancamentos-titulo">
      <div className={destaque ? 'lancamentos__cabecalho lancamentos__cabecalho--video' : 'lancamentos__cabecalho'}>
        <div className="lancamentos__abertura">
          <h2 className="lancamentos__titulo" id="lancamentos-titulo">
            Lançamentos
          </h2>
          <p>Os vasos de cerâmica mais novos da nossa produção.</p>
        </div>

        {destaque && (
          <>
            <VideoDestaque video={destaque.video} capa={destaque.capa} descricao={destaque.descricao} />
            <div className="lancamentos__destaque">
              <h3>{destaque.nome}</h3>
              <p>{destaque.texto}</p>
              <a
                className="lancamentos__botao lancamentos__botao--escuro"
                href={linkWhatsApp(
                  `Olá! Vi o vídeo do "${destaque.nome}" no site e gostaria de um orçamento em quantidade.`
                )}
                data-origem="lancamentos-video"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir orçamento
              </a>
            </div>
          </>
        )}
      </div>

      <ul className="lancamentos__grade">
        {lancamentos.map((item) => (
          <li key={item.id} className={item.largo ? 'lancamento lancamento--largo' : 'lancamento'}>
            <button type="button" className="lancamento__abrir" onClick={() => abrir(item)}>
              <span className={item.inteiro ? 'lancamento__capa lancamento__capa--inteiro' : 'lancamento__capa'}>
                <img
                  src={item.fotos[0].src}
                  alt={item.fotos[0].alt}
                  style={{ objectPosition: item.foco }}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="lancamento__nome">{item.nome}</span>
              <span className="lancamento__texto">{item.texto}</span>
              <span className="lancamento__acao">
                {item.fotos.length > 1 ? `Ver ${item.fotos.length} fotos` : 'Ver detalhes'}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Fecha no botão, na tecla Esc ou clicando fora */}
      <dialog
        ref={janela}
        className="lancamentos__janela"
        aria-labelledby="lancamento-aberto"
        onClose={() => setAberto(null)}
        onClick={(evento) => evento.target === janela.current && janela.current.close()}
      >
        {aberto && (
          <div className="lancamentos__conteudo">
            <div className="lancamentos__fotos">
              <img className="lancamentos__principal" src={foto.src} alt={foto.alt} />
              {aberto.fotos.length > 1 && (
                <ul className="lancamentos__miniaturas">
                  {aberto.fotos.map((opcao) => (
                    <li key={opcao.src}>
                      <button
                        type="button"
                        aria-label={`Ver foto: ${opcao.alt}`}
                        aria-current={opcao === foto}
                        onClick={() => setFoto(opcao)}
                      >
                        <img src={opcao.src} alt="" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="lancamentos__info">
              <h3 id="lancamento-aberto">{aberto.nome}</h3>
              <p>{aberto.texto}</p>
              <a
                className="lancamentos__botao"
                href={linkWhatsApp(
                  `Olá! Vi o lançamento "${aberto.nome}" no site e gostaria de um orçamento em quantidade.`
                )}
                data-origem="lancamentos"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir orçamento
              </a>
              <button type="button" className="lancamentos__fechar" onClick={() => janela.current.close()}>
                Fechar
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
