import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { seoDaPagina } from './paginas.js'

/*
  O HTML de cada página já sai pronto do prerender.js.
  Aqui só mantemos título, descrição e canonical certos quando a pessoa
  navega de uma página para outra sem recarregar o site.
*/
export function useSeo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = seoDaPagina(pathname)
    document.title = seo.titulo
    definir('meta[name="description"]', 'meta', { name: 'description', content: seo.descricao })
    definir('meta[name="robots"]', 'meta', { name: 'robots', content: seo.robots ?? 'index, follow' })
    if (seo.canonica) {
      definir('link[rel="canonical"]', 'link', { rel: 'canonical', href: seo.canonica })
    } else {
      document.querySelector('link[rel="canonical"]')?.remove()
    }
  }, [pathname])
}

function definir(seletor, tag, atributos) {
  const elemento = document.head.querySelector(seletor) ?? document.createElement(tag)
  Object.entries(atributos).forEach(([nome, valor]) => elemento.setAttribute(nome, valor))
  if (!elemento.isConnected) document.head.append(elemento)
}
