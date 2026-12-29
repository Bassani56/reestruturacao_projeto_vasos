import { useRef, useState } from 'react'
import { INSTAGRAM } from '../../data/contato.js'
import { mural } from '../../data/mural.js'
import './mural.css'

export default function Mural() {
  const [aberto, setAberto] = useState(null)
  const janela = useRef(null)

  function abrir(item) {
    setAberto(item)
    janela.current.showModal()
  }

  return (
    <section className="mural" id="instagram" aria-labelledby="mural-titulo">
      <div className="mural__cabecalho">
        <div>
          <h2 className="mural__titulo" id="mural-titulo">
            Veja de perto
          </h2>
          <p>Vídeos e fotos das nossas peças, direto do Instagram.</p>
        </div>
        <a className="mural__perfil" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Ver mais no Instagram
        </a>
      </div>

      <ul className="mural__grade">
        {mural.map((item) => (
          <li key={item.post}>
            <button
              type="button"
              className="mural__item"
              aria-label={`${item.tipo === 'video' ? 'Assistir ao vídeo' : 'Ampliar a foto'}: ${item.texto}`}
              onClick={() => abrir(item)}
            >
              <span className="mural__capa">
                <img src={item.capa} alt="" width="600" height="750" loading="lazy" decoding="async" />
                {item.tipo === 'video' && (
                  <svg className="mural__play" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5l12 7-12 7z" />
                  </svg>
                )}
              </span>
              <span className="mural__texto">{item.texto}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* O vídeo só é carregado quando alguém abre: o site continua leve.
          Fechar (botão, Esc ou clique fora) remove o vídeo e para o som. */}
      <dialog
        ref={janela}
        className="mural__janela"
        aria-label={aberto?.texto}
        onClose={() => setAberto(null)}
        onClick={(evento) => evento.target === janela.current && janela.current.close()}
      >
        {aberto?.tipo === 'video' && (
          <iframe src={`${aberto.post}embed/`} title={aberto.texto} allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
        )}
        {aberto?.tipo === 'foto' && <img src={aberto.capa} alt={aberto.texto} />}
        <div className="mural__acoes">
          <a href={aberto?.post} target="_blank" rel="noopener noreferrer">
            Abrir no Instagram
          </a>
          <button type="button" onClick={() => janela.current.close()}>
            Fechar
          </button>
        </div>
      </dialog>
    </section>
  )
}
