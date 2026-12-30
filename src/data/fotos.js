/* Regras das versões leves das fotos. Usado pelo site e pelo scripts/fotos.js */
export const LARGURAS = [600, 960]

/* ".../1783-Vaso Azul (1).png" vira "1783-vaso-azul-1" */
export function nomeDaFoto(foto) {
  return decodeURIComponent(foto.split('/').pop())
    .replace(/\.[a-z0-9]+$/i, '')
    .normalize('NFD')
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const arquivoDaFoto = (nome, largura) => `/fotos/${nome}-${largura}.webp`
