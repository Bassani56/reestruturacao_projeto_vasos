import { useRef } from 'react'
import Foto from '../../components/foto/Foto.jsx'

export default function Galeria({ nome, fotos, atual, aoEscolher }) {
  const ampliada = useRef(null)

  return (
    <div className="galeria">
      <button
        type="button"
        className="galeria__principal"
        aria-label="Ampliar foto"
        onClick={() => ampliada.current.showModal()}
      >
        <Foto src={atual} tamanho="(max-width: 800px) 90vw, 580px" alt={nome} />
        <svg className="galeria__lupa" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20M10.5 7.8v5.4M7.8 10.5h5.4" />
        </svg>
      </button>

      {fotos.length > 1 && (
        <ul className="galeria__miniaturas">
          {fotos.map((foto, indice) => (
            <li key={foto}>
              <button
                type="button"
                aria-label={`Ver foto ${indice + 1} de ${fotos.length}`}
                aria-current={foto === atual}
                onClick={() => aoEscolher(foto)}
              >
                <Foto src={foto} tamanho="96px" alt="" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Clicar em qualquer lugar (ou Esc) fecha a foto ampliada */}
      <dialog
        ref={ampliada}
        className="galeria__ampliada"
        aria-label={`Foto ampliada: ${nome}`}
        onClick={() => ampliada.current.close()}
      >
        {/* Original em tamanho cheio: "lazy" faz carregar só quando a janela abre */}
        <img src={atual} alt={nome} loading="lazy" />
        <button type="button">Fechar</button>
      </dialog>
    </div>
  )
}
