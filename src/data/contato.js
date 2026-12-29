const TELEFONE = '5541995264057'

export const TELEFONE_VISIVEL = '(41) 99526-4057'
export const INSTAGRAM = 'https://www.instagram.com/casadooleiro14/'
export const EMAIL = 'casadooleiroo14@gmail.com'
export const CIDADE = 'Campo Largo, PR'
export const MAPA =
  'https://www.google.com/maps/place/Casa+do+Oleiro/data=!4m2!3m1!1s0x94dd195d35be4dfd:0x1624baef802fdb7a'

export function linkWhatsApp(mensagem) {
  return `https://wa.me/${TELEFONE}?text=${encodeURIComponent(mensagem)}`
}
