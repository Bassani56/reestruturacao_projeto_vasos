import { useState } from 'react'
import { fotoDoAcabamento, galeria } from '../../data/catalogo.js'

/* Guarda a variante escolhida (acabamento + medida) e a foto em destaque */
export function useProdutoSelecionado(produto) {
  const [variante, setVariante] = useState(produto.variantes[0])
  const [foto, setFoto] = useState(produto.fotos[0])

  function escolherAcabamento(acabamento) {
    const opcoes = produto.variantes.filter((v) => v.acabamento === acabamento)
    const mesmaMedida = opcoes.find(
      (v) => v.altura === variante.altura && v.largura === variante.largura
    )
    setVariante(mesmaMedida ?? opcoes[0])

    const novaFoto = fotoDoAcabamento(produto, acabamento)
    if (novaFoto) setFoto(novaFoto)
  }

  return { variante, setVariante, escolherAcabamento, foto, setFoto, fotos: galeria(produto) }
}
