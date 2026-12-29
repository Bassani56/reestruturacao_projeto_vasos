import { Link } from 'react-router-dom'
import { categorias } from '../../data/catalogo.js'
import {
  CIDADE,
  EMAIL,
  INSTAGRAM,
  MAPA,
  TELEFONE_VISIVEL,
  linkWhatsApp,
} from '../../data/contato.js'
import Logo from '../logo/Logo.jsx'
import './rodape.css'

const externo = { 'data-origem': 'footer', target: '_blank', rel: 'noopener noreferrer' }

export default function Rodape() {
  const whatsapp = linkWhatsApp('Olá, vim pelo site e gostaria de mais informações')

  return (
    <footer className="rodape">
      <div className="rodape__topo">
        <Logo className="rodape__logo" />

        <div className="rodape__redes">
          <a href={INSTAGRAM} aria-label="Instagram" {...externo}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle className="cheio" cx="17.3" cy="6.7" r="1.1" />
            </svg>
          </a>
          <a href={whatsapp} aria-label="WhatsApp" {...externo}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 11.8a8.5 8.5 0 0 1-12.3 7.5L3.5 21l1.7-4.6A8.5 8.5 0 1 1 20.5 11.8z" />
              <path
                className="cheio"
                d="M9.1 8.8c.2-.4.5-.4.8-.4h.4c.2 0 .5 0 .6.4.2.5.7 1.7.8 1.9 0 .2 0 .4-.1.6l-.9 1.1c-.2.2-.3.4-.1.7.2.4.9 1.4 2 2.2.9.6 1.5.8 1.8.7.2 0 .8-.9 1-1.2.2-.3.4-.2.7-.1l2 1c.2.1.4.2.4.4 0 .2-.1 1-.7 1.6-.6.6-1.3.9-2.2.9s-2-.2-3.6-1-2.6-1.8-3.5-2.9-1.4-2.2-1.5-3.1c0-.9.2-1.7.6-2.2z"
              />
            </svg>
          </a>
        </div>
      </div>

      <div className="rodape__colunas">
        <address className="rodape__contatos">
          <p>
            WhatsApp
            <a href={whatsapp} {...externo}>
              {TELEFONE_VISIVEL}
            </a>
          </p>
          <p>
            E-mail
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p>
            Onde estamos
            <a href={MAPA} {...externo}>
              {CIDADE}
            </a>
          </p>
        </address>

        <nav className="rodape__vasos" aria-labelledby="rodape-vasos">
          <h2 id="rodape-vasos">Nossos vasos</h2>
          <ul>
            {categorias.map((categoria) => (
              <li key={categoria.id}>
                <Link to={`/?categoria=${categoria.id}`}>{categoria.nome}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="rodape-casa">
          <h2 id="rodape-casa">Casa do Oleiro</h2>
          <ul>
            <li>
              <Link to="/#sobre">Sobre nós</Link>
            </li>
            <li>
              <Link to="/#lancamentos">Lançamentos</Link>
            </li>
            <li>
              <a
                href={linkWhatsApp('Olá! Gostaria de solicitar orçamento para vasos em quantidade.')}
                {...externo}
              >
                Solicitar orçamento
              </a>
            </li>
            <li>
              <a
                href={linkWhatsApp('Olá! Tenho uma loja e gostaria de consultar os preços para revenda.')}
                {...externo}
              >
                Preços para revenda
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <p className="rodape__direitos">
        © {new Date().getFullYear()} Casa do Oleiro. Todos os direitos reservados.
      </p>
    </footer>
  )
}
