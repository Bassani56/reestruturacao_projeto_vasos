/*
  Roda no fim do "npm run build".

  O Google, o WhatsApp e o Facebook leem o HTML antes do JavaScript. Por isso
  geramos um HTML completo para a página inicial e para cada produto, além do
  sitemap.xml e da página 404. Se algo sair errado, o build para aqui e o site
  que está no ar não é trocado.
*/
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, paginasDoSite, renderizar, seoDaPagina } from './dist-ssr/entry-server.js'

const RAIZ = path.dirname(fileURLToPath(import.meta.url))
const DIST = path.join(RAIZ, 'dist')
const modelo = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')

const BLOCO_SEO = /<!--seo-->[\s\S]*?<!--\/seo-->/
const BLOCO_APP = '<!--app-->'
const PRELOAD_INICIO = /\s*<link rel="preload" as="image"[^>]*>/g

if (!BLOCO_SEO.test(modelo) || !modelo.includes(BLOCO_APP)) {
  throw new Error('O index.html perdeu as marcações <!--seo--> ou <!--app-->')
}

const escapar = (texto) =>
  String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

function tagsSeo(seo) {
  const meta = (atributo, nome, conteudo) =>
    conteudo && `<meta ${atributo}="${nome}" content="${escapar(conteudo)}" />`

  return [
    `<title>${escapar(seo.titulo)}</title>`,
    meta('name', 'description', seo.descricao),
    meta('name', 'keywords', seo.palavras),
    meta('name', 'robots', seo.robots ?? 'index, follow'),
    seo.canonica && `<link rel="canonical" href="${seo.canonica}" />`,
    meta('property', 'og:type', seo.tipo),
    meta('property', 'og:site_name', 'Casa do Oleiro'),
    meta('property', 'og:locale', 'pt_BR'),
    meta('property', 'og:title', seo.titulo),
    meta('property', 'og:description', seo.descricao),
    meta('property', 'og:url', seo.canonica),
    meta('property', 'og:image', seo.imagem),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.titulo),
    meta('name', 'twitter:description', seo.descricao),
    meta('name', 'twitter:image', seo.imagem),
    ...seo.dados.map(
      (dados) =>
        `<script type="application/ld+json">${JSON.stringify(dados).replaceAll('<', '\\u003c')}</script>`
    ),
  ]
    .filter(Boolean)
    .join('\n    ')
}

function montarHtml(caminho) {
  // As funções no replace evitam que "$" no conteúdo seja interpretado
  const html = modelo
    .replace(BLOCO_SEO, () => tagsSeo(seoDaPagina(caminho)))
    .replace(BLOCO_APP, () => renderizar(caminho))
  return caminho === '/' ? html : html.replace(PRELOAD_INICIO, '')
}

function salvar(arquivo, conteudo) {
  const destino = path.join(DIST, arquivo)
  fs.mkdirSync(path.dirname(destino), { recursive: true })
  fs.writeFileSync(destino, conteudo)
}

const paginas = paginasDoSite()
const repetidos = paginas.filter((p, i) => paginas.findIndex((q) => q.caminho === p.caminho) !== i)
if (repetidos.length) throw new Error(`Link repetido: ${repetidos[0].caminho}`)
if (paginas.length < 2) throw new Error('Nenhum produto ativo no produtos.json')

for (const { caminho } of paginas) {
  if (!/^\/$|^\/produtos\/[a-z0-9-]+$/.test(caminho)) throw new Error(`Link inválido: ${caminho}`)
  salvar(path.join(caminho, 'index.html'), montarHtml(caminho))
}

salvar('404.html', montarHtml('/404'))

salvar(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas
  .map(
    ({ caminho, atualizado }) =>
      `  <url><loc>${SITE}${caminho}</loc>${atualizado ? `<lastmod>${atualizado}</lastmod>` : ''}</url>`
  )
  .join('\n')}
</urlset>
`
)

fs.rmSync(path.join(RAIZ, 'dist-ssr'), { recursive: true, force: true })
console.log(`[prerender] ${paginas.length} páginas, 404.html e sitemap.xml prontos`)
