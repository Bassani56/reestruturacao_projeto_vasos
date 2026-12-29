import {
  ativos,
  buscarCategoria,
  buscarProdutoPeloLink,
  formatarMedida,
  linkProduto,
  semRepetir,
  textoAcabamentos,
} from '../data/catalogo.js'
import { loja } from './loja.js'

export const SITE = 'https://casadooleiroo.com.br'

const PALAVRAS_HOME =
  'vasos de ceramica atacado, vasos de ceramica atacado curitiba, vasos para paisagismo, fornecedor de vasos de ceramica, vasos decorativos atacado, vasos em quantidade, vasos para revenda, vasos para projetos, vasos artesanais atacado, ceramica para paisagismo curitiba, casa do oleiro'

// encodeURI: vários nomes de foto têm espaço e acento
const urlCompleta = (caminho) =>
  encodeURI(caminho.startsWith('http') ? caminho : SITE + caminho)

/* Título, descrição, canonical e dados estruturados de cada endereço do site */
export function seoDaPagina(caminho) {
  if (caminho === '/') return seoInicio()
  const produto = caminho.startsWith('/produtos/') && buscarProdutoPeloLink(caminho)
  return produto ? seoProduto(produto) : seoNaoEncontrada()
}

/* Endereços que viram página própria e entram no sitemap */
export function paginasDoSite() {
  return [
    { caminho: '/' },
    ...ativos.map((produto) => ({ caminho: linkProduto(produto), atualizado: produto.atualizado })),
  ]
}

function seoInicio() {
  return {
    titulo: 'Vasos de Cerâmica em Curitiba | Atacado e Varejo | Casa do Oleiro',
    descricao:
      'Vasos de cerâmica no atacado em Curitiba. Fornecemos vasos artesanais em quantidade para paisagistas, arquitetos, decoradores, floriculturas e revendedores. Produção própria com preços especiais por volume.',
    palavras: PALAVRAS_HOME,
    canonica: `${SITE}/`,
    imagem: `${SITE}/fundo.webp`,
    tipo: 'website',
    dados: [loja],
  }
}

function seoProduto(produto) {
  const url = SITE + linkProduto(produto)
  const categoria = buscarCategoria(produto.categoria)
  const medidas = semRepetir(produto.variantes.map(formatarMedida)).join(' e ')
  const imagens = produto.fotos.slice(0, 5).map(urlCompleta)
  const descricao = `${produto.nome} em cerâmica feita à mão, ${medidas}. Acabamento: ${textoAcabamentos(produto).toLowerCase()}. Atacado em Curitiba, com produção própria.`

  return {
    titulo: `${produto.nome} em Cerâmica | Casa do Oleiro`,
    descricao,
    palavras: `${produto.nome}, vasos de ceramica atacado, vasos para paisagismo, fornecedor vasos ceramica curitiba, vasos em quantidade, vasos decorativos atacado, casa do oleiro`,
    canonica: url,
    imagem: imagens[0],
    tipo: 'product',
    dados: [
      loja,
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${produto.nome} em cerâmica`,
        image: imagens,
        description: `${descricao} ${produto.descricao}`,
        sku: produto.id,
        category: categoria.nome,
        material: 'Cerâmica',
        brand: { '@type': 'Brand', name: 'Casa do Oleiro' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'BRL',
          // Tem que ser o mesmo preço que aparece quando a página abre
          price: String(produto.variantes[0].preco),
          // Renovado a cada publicação do site: fim do ano seguinte
          priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          url,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: produto.nome, item: url },
        ],
      },
    ],
  }
}

function seoNaoEncontrada() {
  return {
    titulo: 'Página não encontrada | Casa do Oleiro',
    descricao: 'O endereço não existe ou o produto saiu de linha.',
    imagem: `${SITE}/fundo.webp`,
    tipo: 'website',
    robots: 'noindex, follow',
    dados: [],
  }
}
