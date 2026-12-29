import catalogo from '../../produtos.json'

export const ativos = catalogo.produtos.filter((produto) => produto.ativo)

/* Cada categoria já sai com o produto principal e a lista completa de produtos dela */
export const categorias = catalogo.categorias
  .map((categoria) => {
    const produtos = ativos
      .filter((produto) => produto.categoria === categoria.id)
      .sort((a, b) => a.ordem - b.ordem)

    return {
      ...categoria,
      produtos,
      principal: produtos.find((produto) => produto.id === categoria.principal) ?? produtos[0],
    }
  })
  .filter((categoria) => categoria.produtos.length > 0)

export function buscarCategoria(id) {
  return categorias.find((categoria) => categoria.id === id)
}

/*
  O campo "link" do produtos.json é o endereço que o Google já conhece.
  Pode mudar o nome do produto à vontade, mas NÃO mude o link.
  Em produto novo, crie um link no formato nome-do-produto-id.
*/
export function linkProduto(produto) {
  return `/produtos/${produto.link}`
}

/* Só o id do final conta, então links antigos com outro nome continuam funcionando */
export function buscarProdutoPeloLink(link = '') {
  return ativos.find((produto) => link.endsWith(produto.id))
}

/* Junta as fotos gerais e as de cada acabamento à venda, sem repetir a mesma foto */
export function galeria(produto) {
  const aVenda = new Set(produto.variantes.map((variante) => variante.acabamento))
  const fotos = [
    ...produto.fotos,
    ...produto.cores.filter((cor) => aVenda.has(cor.nome)).flatMap((cor) => cor.fotos),
  ]
  const vistas = new Set()
  return fotos.filter((foto) => {
    const arquivo = nomeDoArquivo(foto)
    if (vistas.has(arquivo)) return false
    vistas.add(arquivo)
    return true
  })
}

/* Primeira foto do acabamento, já na versão que aparece na galeria */
export function fotoDoAcabamento(produto, acabamento) {
  const foto = produto.cores.find((cor) => cor.nome === acabamento)?.fotos[0]
  return foto && galeria(produto).find((item) => nomeDoArquivo(item) === nomeDoArquivo(foto))
}

/* As cópias da mesma foto só mudam no número que o upload coloca na frente do nome */
function nomeDoArquivo(foto) {
  return foto.split('/').pop().replace(/^\d+-/, '')
}

const real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatarPreco = (valor) => real.format(valor)

export const formatarMedida = ({ altura, largura }) => `${altura} × ${largura} cm`

export const semRepetir = (lista) => [...new Set(lista)]

export function textoPreco(produto) {
  const precos = produto.variantes.map((variante) => variante.preco)
  const menor = Math.min(...precos)
  return precos.some((preco) => preco > menor) ? `A partir de ${formatarPreco(menor)}` : formatarPreco(menor)
}

export function textoMedidas(produto) {
  return semRepetir(produto.variantes.map(formatarMedida)).join(', ')
}

export function textoAcabamentos(produto) {
  return semRepetir(produto.variantes.map((v) => v.acabamento)).join(', ')
}
