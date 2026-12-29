import { Route, Routes } from 'react-router-dom'
import { useSeo } from './seo/useSeo.js'
import { useAnalytics } from './seo/analytics.js'
import Menu from './components/menu/Menu.jsx'
import Rodape from './components/rodape/Rodape.jsx'
import Inicio from './pages/Inicio.jsx'
import PaginaProduto from './pages/produto/PaginaProduto.jsx'

export default function App() {
  useSeo()
  useAnalytics()

  return (
    <>
      <Menu />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/produtos/:link" element={<PaginaProduto />} />
          <Route path="*" element={<PaginaProduto />} />
        </Routes>
      </main>
      <Rodape />
    </>
  )
}
