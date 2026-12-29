import { Link } from 'react-router-dom'
import {
  linkProduto,
  textoAcabamentos,
  textoMedidas,
  textoPreco,
} from '../../data/catalogo.js'
import './lista-produtos.css'

/* Grade de produtos: cada cartão inteiro leva para a página do produto */
export default function ListaProdutos({ produtos }) {
  return (
    <ul className="lista-produtos">
      {produtos.map((produto) => (
        <li key={produto.id}>
          <Link className="cartao" to={linkProduto(produto)}>
            <img className="cartao__foto" src={produto.fotos[0]} alt="" loading="lazy" decoding="async" />
            <span className="cartao__nome">{produto.nome}</span>
            <span>{textoMedidas(produto)}</span>
            <span>{textoAcabamentos(produto)}</span>
            <span className="cartao__preco">{textoPreco(produto)}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
