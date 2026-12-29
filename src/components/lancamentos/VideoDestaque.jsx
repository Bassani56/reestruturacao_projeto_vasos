import { useEffect, useRef, useState } from 'react'

/* Vídeo sem som, em repetição. Só carrega e toca quando aparece na tela,
   para não pesar na abertura do site */
export default function VideoDestaque({ video, capa, descricao }) {
  const elemento = useRef(null)
  const pausadoPeloVisitante = useRef(false)
  const [tocando, setTocando] = useState(false)

  function tocar() {
    elemento.current.muted = true
    // o navegador pode recusar (economia de bateria): aí fica a capa e o botão
    elemento.current.play().catch(() => {})
  }

  useEffect(() => {
    // quem pediu menos movimento no aparelho decide se quer tocar
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pausadoPeloVisitante.current = true
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) elemento.current?.pause()
        else if (!pausadoPeloVisitante.current) tocar()
      },
      { threshold: 0.35 }
    )
    observador.observe(elemento.current)
    return () => observador.disconnect()
  }, [])

  function alternar() {
    pausadoPeloVisitante.current = tocando
    if (tocando) elemento.current.pause()
    else tocar()
  }

  return (
    <div className="lancamentos__video">
      <video
        ref={elemento}
        src={video}
        poster={capa}
        aria-label={descricao}
        width="576"
        height="1024"
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
      />
      <button type="button" aria-label={tocando ? 'Pausar vídeo' : 'Tocar vídeo'} onClick={alternar}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={tocando ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5l12 7-12 7z'} />
        </svg>
      </button>
    </div>
  )
}
