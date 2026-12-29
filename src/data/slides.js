import { INSTAGRAM, linkWhatsApp } from './contato.js'

/*
  Para editar o carrossel, mexa só neste arquivo.
  - formato: como a foto aparece
      'tela'   = ocupa o fundo todo (use foto horizontal com 1500 px de largura ou mais)
      'metade' = ocupa um lado inteiro, até a borda (foto horizontal ou quadrada)
      'fotos'  = uma foto 4:3 ou duas fotos verticais 2:3, com cantos suaves, sem corte
  - fundo: cor da faixa (variáveis em index.css)
  - fotos: uma ou duas imagens da pasta public
  - srcCelular: opcional, versão vertical da foto para celular e tablet em pé (ex.: 1080 x 1600)
  - foco: parte da foto que fica visível no recorte (object-position)
*/
export const slides = [
  {
    id: 'atacado',
    formato: 'tela',
    fundo: 'var(--manganes)',
    titulo: 'Vasos de cerâmica no atacado em Curitiba',
    texto: 'Direto de quem produz, com preços especiais por volume.',
    botao: 'Solicitar orçamento',
    link: linkWhatsApp('Olá! Gostaria de solicitar orçamento para vasos em quantidade.'),
    fotos: [
      {
        src: '/capa-oleiro.webp',
        srcCelular: '/capa-oleiro-celular.webp',
        alt: 'Oleiro moldando uma peça de barro ao lado de vasos e de um jarro de cerâmica',
        foco: '82% 5%',
      },
    ],
  },
  {
    id: 'projetos',
    formato: 'fotos',
    fundo: 'var(--celadon)',
    titulo: 'Vasos em quantidade para o seu projeto de paisagismo',
    texto: 'Atendemos paisagistas, arquitetos, construtoras e condomínios.',
    botao: 'Falar sobre um projeto',
    link: linkWhatsApp('Olá! Tenho um projeto e gostaria de orçamento para vasos em quantidade.'),
    fotos: [
      { src: '/images/img_edit/img3/charuto_alto2.webp', alt: 'Dois vasos charuto altos, verde-claros, com flores', foco: '50% 75%' },
      { src: '/images/img_edit/img4/cilindro_alto2.webp', alt: 'Vaso cilindro alto preto com folhagem', foco: '50% 55%' },
    ],
  },
  {
    id: 'revenda',
    formato: 'metade',
    fundo: 'var(--oliva)',
    titulo: 'Preço de fábrica para floriculturas e revendedores',
    texto: 'Modelos variados para abastecer a sua loja, do vaso mini à fonte de jardim.',
    botao: 'Consultar preço de revenda',
    link: linkWhatsApp('Olá! Tenho uma loja e gostaria de consultar os preços para revenda.'),
    fotos: [
      { src: '/jarros-granito.webp', alt: 'Três jarros de cerâmica com acabamento granito, em tamanhos diferentes', foco: '50% 60%' },
    ],
  },
  {
    id: 'artesanal',
    formato: 'fotos',
    fundo: 'var(--oxido)',
    titulo: 'Feitos à mão, um por um, do barro ao acabamento',
    texto: 'Moldados no torno, pintados com pincel e queimados. Nenhuma peça sai igual à outra.',
    botao: 'Ver peças no Instagram',
    link: INSTAGRAM,
    fotos: [
      { src: '/oleiro-vasos.webp', alt: 'Mãos de um oleiro moldando um vaso de barro no torno', foco: '50% 25%' },
    ],
  },
]
