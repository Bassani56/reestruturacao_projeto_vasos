import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { buscarCategoria } from '../data/catalogo.js'

/* Mesmos eventos do site anterior, para o histórico do Google Analytics continuar comparável */
function enviar(evento, dados) {
  window.gtag?.('event', evento, dados)
}

export function useAnalytics() {
  const { pathname } = useLocation()

  // O index.html desliga o page_view automático; todos são enviados por aqui
  useEffect(() => {
    enviar('page_view', {
      page_path: pathname + window.location.search,
      page_title: document.title,
      page_location: window.location.href,
    })
  }, [pathname])

  // Qualquer clique em link do WhatsApp conta como conversão.
  // Não chamar o parâmetro de "source": o GA4 trocaria a origem real da visita por ele
  useEffect(() => {
    function aoClicar(evento) {
      const link = evento.target.closest?.('a[href^="https://wa.me/"]')
      if (link) enviar('click_whatsapp', { origem_clique: link.dataset.origem ?? 'outro' })
    }
    document.addEventListener('click', aoClicar)
    return () => document.removeEventListener('click', aoClicar)
  }, [])
}

export function registrarProdutoVisto(produto) {
  const preco = produto.variantes[0].preco
  enviar('view_item', {
    currency: 'BRL',
    value: preco,
    items: [
      {
        item_id: produto.id,
        item_name: produto.nome,
        item_category: buscarCategoria(produto.categoria).nome,
        price: preco,
      },
    ],
  })
}
