import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

/* Usado só pelo prerender.js, na hora do build */
export { SITE, paginasDoSite, seoDaPagina } from './seo/paginas.js'

export function renderizar(caminho) {
  return renderToString(
    <StaticRouter location={caminho}>
      <App />
    </StaticRouter>
  )
}
