import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import Carrossel from '../components/carrossel/Carrossel.jsx'
import Lancamentos from '../components/lancamentos/Lancamentos.jsx'
import Sobre from '../components/sobre/Sobre.jsx'
import Categorias from '../components/categorias/Categorias.jsx'
import Mural from '../components/mural/Mural.jsx'

export default function Inicio() {
  const { hash, search, key, state } = useLocation()
  const tipoNavegacao = useNavigationType()

  // Links como /#sobre descem até a seção; um link simples para o início volta ao topo.
  // O botão voltar do navegador (POP) fica por conta dele.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else if (tipoNavegacao !== 'POP' && !search && !state?.manterPosicao) window.scrollTo(0, 0)
  }, [hash, search, key, state, tipoNavegacao])

  return (
    <>
      {/* Parte 1: carrossel (o menu fica no App.jsx, porque aparece em todas as páginas) */}
      <Carrossel />

      {/* Destaque: lançamentos (editar em src/data/lancamentos.js) */}
      <Lancamentos />

      {/* Parte 2: sobre a Casa do Oleiro */}
      <Sobre />

      {/* Parte 3: vasos por categoria */}
      <Categorias />

      {/* Parte 4: vídeos e fotos do Instagram */}
      <Mural />
    </>
  )
}
