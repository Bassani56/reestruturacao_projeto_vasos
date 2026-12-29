import { useEffect, useRef, useState } from 'react'
import { EMAIL, INSTAGRAM, TELEFONE_VISIVEL, linkWhatsApp } from '../../data/contato.js'
import Logo from '../logo/Logo.jsx'
import './menu.css'

export default function Menu() {
  const [aberto, setAberto] = useState(false)
  const contatoRef = useRef(null)
  const botaoRef = useRef(null)

  // Fecha o menu de contato ao clicar fora ou apertar Esc
  useEffect(() => {
    if (!aberto) return

    function aoClicar(evento) {
      if (!contatoRef.current?.contains(evento.target)) setAberto(false)
    }
    function aoTeclar(evento) {
      if (evento.key !== 'Escape') return
      setAberto(false)
      botaoRef.current?.focus()
    }

    document.addEventListener('pointerdown', aoClicar)
    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.removeEventListener('pointerdown', aoClicar)
      document.removeEventListener('keydown', aoTeclar)
    }
  }, [aberto])

  return (
    <header className="menu">
      <Logo className="menu__logo" />

      <nav className="menu__links" aria-label="Principal">
        <a className="menu__link" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>

        <div className="menu__contato" ref={contatoRef}>
          <button
            ref={botaoRef}
            type="button"
            className="menu__link menu__link--destaque"
            aria-expanded={aberto}
            aria-controls="opcoes-contato"
            onClick={() => setAberto(!aberto)}
          >
            Contato
            <svg className="menu__seta" viewBox="0 0 12 8" aria-hidden="true">
              <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>

          <div id="opcoes-contato" className="menu__opcoes" hidden={!aberto}>
            <a
              href={linkWhatsApp('Olá, vim pelo site e gostaria de mais informações')}
              data-origem="menu"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setAberto(false)}
            >
              WhatsApp
              <span>{TELEFONE_VISIVEL}</span>
            </a>
            <a href={`mailto:${EMAIL}`} onClick={() => setAberto(false)}>
              E-mail
              <span>{EMAIL}</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
