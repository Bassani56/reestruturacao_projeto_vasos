/*
  Cria versões leves das fotos dos produtos. Rode "npm run fotos" sempre que
  colocar ou trocar fotos no produtos.json.

  As fotos originais não são alteradas. As versões leves vão para public/fotos,
  e a lista do que já foi feito fica em src/data/fotos.json. Foto que ainda não
  está na lista aparece no site na versão original.
*/
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { LARGURAS, arquivoDaFoto, nomeDaFoto } from '../src/data/fotos.js'

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const PUBLIC = path.join(RAIZ, 'public')
const LISTA = path.join(RAIZ, 'src/data/fotos.json')
const AO_MESMO_TEMPO = 6

const existe = (arquivo) => fs.access(arquivo).then(() => true, () => false)
const caminho = (nome, largura) => path.join(PUBLIC, arquivoDaFoto(nome, largura))

async function lerOriginal(foto) {
  if (!foto.startsWith('http')) return fs.readFile(path.join(PUBLIC, foto))
  const resposta = await fetch(encodeURI(decodeURI(foto)))
  if (!resposta.ok) throw new Error(`o servidor respondeu ${resposta.status}`)
  return Buffer.from(await resposta.arrayBuffer())
}

async function preparar(foto) {
  const nome = nomeDaFoto(foto)
  const prontas = await Promise.all(LARGURAS.map((largura) => existe(caminho(nome, largura))))
  if (prontas.every(Boolean)) return 0

  const original = await lerOriginal(foto)
  for (const largura of LARGURAS) {
    await sharp(original)
      .rotate() // respeita a posição em que o celular tirou a foto
      .resize({ width: largura, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(caminho(nome, largura))
  }
  return original.length
}

const { produtos } = JSON.parse(await fs.readFile(path.join(RAIZ, 'produtos.json'), 'utf8'))
const fotos = [
  ...new Set(
    produtos.filter((p) => p.ativo).flatMap((p) => [...p.fotos, ...p.cores.flatMap((cor) => cor.fotos)])
  ),
]
const nomes = new Map()
for (const foto of fotos) {
  const nome = nomeDaFoto(foto)
  if (nomes.has(nome)) throw new Error(`Duas fotos ficariam com o mesmo nome: ${nomes.get(nome)} e ${foto}`)
  nomes.set(nome, foto)
}

await fs.mkdir(path.join(PUBLIC, 'fotos'), { recursive: true })
const fila = [...fotos]
const feitas = []
const falhas = []
let novas = 0

async function trabalhar() {
  while (fila.length) {
    const foto = fila.shift()
    try {
      if (await preparar(foto)) novas += 1
      feitas.push(nomeDaFoto(foto))
    } catch (erro) {
      falhas.push(`${foto}: ${erro.message}`)
    }
  }
}
await Promise.all(Array.from({ length: AO_MESMO_TEMPO }, trabalhar))
await fs.writeFile(LISTA, `${JSON.stringify(feitas.sort(), null, 1)}\n`)

console.log(`${feitas.length} de ${fotos.length} fotos prontas (${novas} novas).`)
if (falhas.length) {
  console.log(`\n${falhas.length} não deram certo e seguem na versão original:`)
  for (const falha of falhas.slice(0, 10)) console.log(`- ${falha}`)
  console.log('\nConfira a internet e rode "npm run fotos" de novo: ele continua de onde parou.')
}
