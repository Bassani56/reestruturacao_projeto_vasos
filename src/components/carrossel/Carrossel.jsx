import { useEffect, useRef, useState } from 'react'
import { slides } from '../../data/slides.js'
import './carrossel.css'

const TEMPO_POR_SLIDE = 7000
const DISTANCIA_MINIMA_ARRASTE = 45
// Se mudar, mude também o preload da capa no index.html
const TELA_EM_PE = '(max-width: 960px) and (orientation: portrait)'

const prefereMenosMovimento = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Carrossel() {
  const [atual, setAtual] = useState(0)
  const [pausado, setPausado] = useState(prefereMenosMovimento)
  const [emUso, setEmUso] = useState(false) // mouse em cima ou foco do teclado
  const toque = useRef(null)

  const irPara = (indice) => setAtual((indice + slides.length) % slides.length)
  const rodando = !pausado && !emUso

  useEffect(() => {
    if (!rodando) return
    const timer = setTimeout(() => setAtual((atual + 1) % slides.length), TEMPO_POR_SLIDE)
    return () => clearTimeout(timer)
  }, [atual, rodando])

  function aoTeclar(evento) {
    if (evento.key === 'ArrowLeft') irPara(atual - 1)
    if (evento.key === 'ArrowRight') irPara(atual + 1)
  }

  function aoSoltarToque(evento) {
    if (!toque.current) return
    const { clientX, clientY } = evento.changedTouches[0]
    const dx = clientX - toque.current.x
    const dy = clientY - toque.current.y
    toque.current = null
    if (Math.abs(dx) < DISTANCIA_MINIMA_ARRASTE || Math.abs(dx) < Math.abs(dy)) return
    irPara(dx < 0 ? atual + 1 : atual - 1)
  }

  return (
    <section
      className="carrossel"
      style={{ backgroundColor: slides[atual].fundo }}
      aria-roledescription="carrossel"
      aria-label="Destaques da Casa do Oleiro"
      onKeyDown={aoTeclar}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setEmUso(true)}
      onPointerLeave={() => setEmUso(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setEmUso(true)}
      onBlur={() => setEmUso(false)}
      onTouchStart={(e) => {
        toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }}
      onTouchEnd={aoSoltarToque}
    >
      <div className="carrossel__palco" aria-live={rodando ? 'off' : 'polite'}>
        {slides.map((slide, indice) => {
          const ativo = indice === atual
          const Titulo = indice === 0 ? 'h1' : 'h2'

          return (
            <article
              key={slide.id}
              className={`slide slide--${slide.formato} ${slide.fotoInteira ? 'slide--inteira' : ''} ${ativo ? 'slide--ativo' : ''}`}
              aria-roledescription="slide"
              aria-label={`${indice + 1} de ${slides.length}`}
              aria-hidden={!ativo}
            >
              <div className="slide__vaso">
                <div className="slide__fotos">
                  {slide.fotos.map((foto) => (
                    <picture key={foto.src}>
                      {foto.srcCelular && <source media={TELA_EM_PE} srcSet={foto.srcCelular} />}
                      <img
                        src={foto.src}
                        alt={foto.alt}
                        style={{ objectPosition: foto.foco }}
                        fetchpriority={indice === 0 ? 'high' : 'low'}
                        draggable="false"
                      />
                    </picture>
                  ))}
                </div>
                {slide.legenda && <p className="slide__legenda">{slide.legenda}</p>}
              </div>

              <div className="slide__conteudo">
                <Titulo className="slide__titulo">{slide.titulo}</Titulo>
                <p className="slide__texto">{slide.texto}</p>
                <a className="slide__botao" href={slide.link} data-origem="carrossel" target="_blank" rel="noopener noreferrer">
                  {slide.botao}
                </a>
              </div>
            </article>
          )
        })}
      </div>

      <button
        type="button"
        className="carrossel__seta carrossel__seta--anterior"
        aria-label="Slide anterior"
        onClick={() => irPara(atual - 1)}
      >
        <svg viewBox="0 0 16 28" aria-hidden="true">
          <path d="M14 2L2 14l12 12" />
        </svg>
      </button>
      <button
        type="button"
        className="carrossel__seta carrossel__seta--proximo"
        aria-label="Próximo slide"
        onClick={() => irPara(atual + 1)}
      >
        <svg viewBox="0 0 16 28" aria-hidden="true">
          <path d="M2 2l12 12L2 26" />
        </svg>
      </button>

      <div className="carrossel__controles">
        {slides.map((slide, indice) => (
          <button
            key={slide.id}
            type="button"
            className="carrossel__ponto"
            aria-label={`Ir para o slide ${indice + 1}`}
            aria-current={indice === atual}
            onClick={() => irPara(indice)}
          />
        ))}
        <button
          type="button"
          className="carrossel__pausa"
          aria-label={pausado ? 'Retomar troca automática' : 'Pausar troca automática'}
          onClick={() => setPausado(!pausado)}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true">
            {pausado ? <path d="M2 1l9 5-9 5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
          </svg>
        </button>
      </div>
    </section>
  )
}
