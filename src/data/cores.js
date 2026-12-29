/*
  Amostra de cor de cada acabamento na página do produto (aproximada, tirada das fotos).
  Com duas cores, a segunda aparece na faixa de cima, como a borda do vaso.
*/
const amostras = {
  Amadeirado: ['#5a2d1c'],
  Amarelo: ['#b58d1f'],
  'Amarelo com preto': ['#b58d1f', '#1f1f1f'],
  Azul: ['#2f6796'],
  'Azul com preto': ['#23375c', '#1a1a1f'],
  'Bege com marrom': ['#c3ab86', '#6d5235'],
  Branco: ['#eeebe4'],
  'Branco com preto': ['#eeebe4', '#2a2a2a'],
  Cinza: ['#9c9c9a'],
  'Cinza claro': ['#c6c9ca'],
  'Cinza escuro': ['#4d4f50'],
  Esmaltado: ['#9db1b1', '#c9793f'],
  Granito: ['#8b8e8f'],
  'Marrom com verde': ['#24472f', '#5f3a22'],
  Natural: ['#cf7a4b'],
  Nude: ['#dccdb6'],
  Preto: ['#1e1e1e'],
  'Preto com dourado': ['#1e1e1e', '#a8813a'],
  'Rose gold': ['#d9b9a5'],
  Verde: ['#1f5a45'],
  'Verde com marrom': ['#245642', '#6b4326'],
  'Verde com preto': ['#1f5a45', '#1a1a1a'],
  Vermelho: ['#b3202a'],
  'Vermelho com preto': ['#b3202a', '#1f1f1f'],
  Verniz: ['#4a2013'],
}

export function fundoDaAmostra(acabamento) {
  const [corpo, borda = corpo] = amostras[acabamento] ?? ['#b9b9b9']
  return `linear-gradient(${borda} 30%, ${corpo} 30%)`
}
