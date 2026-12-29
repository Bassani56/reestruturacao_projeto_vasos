import { publicos } from '../../data/publicos.js'
import './sobre.css'

export default function Sobre() {
  return (
    <section className="sobre" id="sobre" aria-labelledby="sobre-titulo">
      <h2 className="sobre__titulo" id="sobre-titulo">
        Sobre a Casa do Oleiro
      </h2>

      <div className="sobre__corpo">
        <div className="sobre__apresentacao">
          <p>
            A Casa do Oleiro produz vasos de cerâmica artesanais em Curitiba. Cada peça é feita à
            mão, resistente e pronta para ambientes internos e externos, de vasos para plantas a
            fontes de jardim.
          </p>
          <p>
            <strong>Vendemos em quantidade para:</strong>
          </p>
        </div>

        <ul className="sobre__publicos">
          {publicos.map((publico) => (
            <li key={publico.nome}>
              <span className="sobre__nome">{publico.nome}</span>
              <span className="sobre__descricao">{publico.descricao}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="sobre__fecho">
        A produção é própria e o preço melhora conforme o volume do pedido. Conte quais modelos e
        quantas peças você precisa: o orçamento é sem compromisso.
      </p>
    </section>
  )
}
