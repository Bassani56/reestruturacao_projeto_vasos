import { LARGURAS, arquivoDaFoto, nomeDaFoto } from '../../data/fotos.js'
import prontas from '../../data/fotos.json'

const comVersaoLeve = new Set(prontas)

/*
  Foto de produto. O navegador escolhe a versão mais leve que serve para a tela.
  - tamanho: largura em que a foto aparece (atributo "sizes" do HTML)
  Sem versão leve (veja scripts/fotos.js), mostra a foto original.
*/
export default function Foto({ src, tamanho, ...resto }) {
  const nome = nomeDaFoto(src)
  if (!comVersaoLeve.has(nome)) return <img src={src} {...resto} />

  return (
    <img
      sizes={tamanho}
      srcSet={LARGURAS.map((largura) => `${arquivoDaFoto(nome, largura)} ${largura}w`).join(', ')}
      src={arquivoDaFoto(nome, LARGURAS.at(-1))}
      {...resto}
    />
  )
}
