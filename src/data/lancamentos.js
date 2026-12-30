/*
  Vídeo que abre a seção de lançamentos.
  Para trocar: coloque o vídeo (sem som, em pé, de até uns 2 MB) e uma foto de
  capa em public/lancamentos, com nome novo, e mude os dados. Para tirar, deixe destaque = null
*/
export const destaque = {
  nome: 'Vaso verde com dourado',
  texto: 'Do barro ao esmalte: o relevo é marcado na argila e o vaso termina em verde brilhante, com faixas douradas.',
  video: '/lancamentos/vaso-verde-girando.mp4',
  capa: '/lancamentos/vaso-verde-girando-capa.webp',
  descricao: 'Vídeo do vaso girando, primeiro no barro e depois esmaltado de verde com faixas douradas',
}

/*
  Para publicar um lançamento, mexa só neste arquivo:
  1. Coloque as fotos na pasta public/lancamentos (nome sem espaço nem acento)
  2. Copie um bloco { ... } abaixo, cole no começo da lista e troque os dados

  - id: nome curto e único, sem espaço
  - largo: true para o cartão largo (foto deitada); sem ele, o cartão é quadrado
  - inteiro: true mostra a capa inteira, sem cortar nada (ideal para foto com
    fundo transparente ou quando o vaso encosta na borda da foto)
  - foco: parte da foto que fica visível no cartão (object-position),
    só vale sem o inteiro
  - fotos: a primeira é a capa; as outras aparecem ao abrir

  O visual fecha certinho com os cartões largos em pares e os quadrados em trios.
  Se a lista ficar vazia, a seção some do site.
*/
export const lancamentos = [
  {
    id: 'verdes-com-dourado',
    largo: true,
    inteiro: true,
    nome: 'Vasos verdes com dourado',
    texto: 'Verde brilhante com faixas douradas em relevo e borda recortada à mão. Três formatos que combinam entre si.',
    fotos: [
      { src: '/lancamentos/verde-dourado-trio.webp', alt: 'Três vasos de cerâmica verdes com faixas douradas em relevo' },
      { src: '/lancamentos/verde-dourado-bojudo.webp', alt: 'Vaso bojudo verde com faixas douradas em relevo' },
      { src: '/lancamentos/verde-dourado-cilindro.webp', alt: 'Vaso cilíndrico verde com ondas douradas em relevo' },
      { src: '/lancamentos/verde-dourado-alto.webp', alt: 'Vaso alto verde com base dourada em relevo' },
    ],
  },
  {
    id: 'azuis-com-dourado',
    largo: true,
    inteiro: true,
    nome: 'Vasos azuis com dourado',
    texto: 'Azul intenso com a frente dourada, riscada em ondas. Três formatos que combinam entre si.',
    fotos: [
      { src: '/lancamentos/azul-dourado-trio.webp', alt: 'Três vasos de cerâmica azuis com a frente dourada em relevo' },
      { src: '/lancamentos/azul-dourado-bojudo.webp', alt: 'Vaso bojudo azul com a frente dourada em relevo' },
      { src: '/lancamentos/azul-dourado-alto.webp', alt: 'Vaso alto azul com a frente dourada em relevo' },
      { src: '/lancamentos/azul-dourado-conico.webp', alt: 'Vaso cônico azul com galhos dourados em relevo' },
    ],
  },
  {
    id: 'monster-flowers',
    largo: true,
    nome: 'Monster Flowers',
    texto: 'Vasos divertidos, com olhos saltados e boca aberta para a planta. Três tamanhos, em verde ou vermelho.',
    foco: '55% 50%',
    fotos: [
      { src: '/lancamentos/monster-verde-trio.webp', alt: 'Três vasos Monster Flowers verdes, em tamanhos diferentes' },
      { src: '/lancamentos/monster-vermelho-trio.webp', alt: 'Três vasos Monster Flowers vermelhos, em tamanhos diferentes' },
      { src: '/lancamentos/monster-verde.webp', alt: 'Vaso Monster Flowers verde' },
      { src: '/lancamentos/monster-vermelho.webp', alt: 'Vaso Monster Flowers vermelho' },
    ],
  },
  {
    id: 'pretos-com-dourado',
    largo: true,
    nome: 'Vasos pretos com dourado',
    texto: 'Preto brilhante com galhos dourados em relevo. Três formatos que combinam entre si.',
    foco: '40% 50%',
    fotos: [
      { src: '/lancamentos/preto-dourado-trio.webp', alt: 'Três vasos de cerâmica pretos com relevo dourado' },
      { src: '/lancamentos/preto-dourado-alto.webp', alt: 'Vaso alto preto com relevo dourado' },
      { src: '/lancamentos/preto-dourado-bacia.webp', alt: 'Vaso baixo preto com relevo dourado' },
      { src: '/lancamentos/preto-dourado-copo.webp', alt: 'Vaso cônico preto com relevo dourado' },
    ],
  },
  {
    id: 'brancos-com-dourado',
    nome: 'Vasos brancos com dourado',
    inteiro: true,
    texto: 'Branco com uma faixa dourada trabalhada em relevo, em mais de um formato.',
    fotos: [
      { src: '/lancamentos/branco-dourado-alto-recorte.webp', alt: 'Vaso alto de cerâmica branco com faixa dourada em relevo' },
      { src: '/lancamentos/branco-dourado-bacia.webp', alt: 'Vaso baixo de cerâmica branco com faixa dourada em relevo' },
    ],
  },
  {
    id: 'bacia-azul',
    nome: 'Bacia azul texturizada',
    inteiro: true,
    texto: 'Azul intenso, lisa por dentro e com textura trabalhada por fora.',
    fotos: [{ src: '/lancamentos/bacia-azul-recorte.webp', alt: 'Bacia de cerâmica azul com textura' }],
  },
  {
    id: 'preto-com-corrente',
    nome: 'Vaso preto com corrente dourada',
    texto: 'Corpo preto texturizado, borda lisa e uma corrente dourada em volta.',
    inteiro: true,
    fotos: [{ src: '/lancamentos/preto-corrente-recorte.webp', alt: 'Vaso de cerâmica preto texturizado com corrente dourada' }],
  },
]
