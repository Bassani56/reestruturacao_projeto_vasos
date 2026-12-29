import { useState } from 'react'
import { formatarMedida, formatarPreco, semRepetir } from '../../data/catalogo.js'
import { linkWhatsApp } from '../../data/contato.js'
import { fundoDaAmostra } from '../../data/cores.js'

export default function Opcoes({ produto, selecao }) {
  const { variante, setVariante, escolherAcabamento } = selecao
  const [quantidade, setQuantidade] = useState('1')

  const acabamentos = semRepetir(produto.variantes.map((v) => v.acabamento))
  const medidas = produto.variantes.filter((v) => v.acabamento === variante.acabamento)
  const pecas = Math.max(1, Number.parseInt(quantidade, 10) || 1)

  const mensagem = [
    'Olá! Gostaria de um orçamento:',
    `${produto.nome} (código ${produto.codigo})`,
    `Acabamento: ${variante.acabamento}`,
    `Medida: ${formatarMedida(variante)}`,
    `Quantidade: ${pecas}`,
  ].join('\n')

  return (
    <div className="opcoes">
      <h1 className="opcoes__nome">{produto.nome}</h1>

      <p className="opcoes__preco">
        {formatarPreco(variante.preco)} <span>por peça</span>
      </p>
      <p>Preço especial conforme a quantidade.</p>

      <fieldset>
        <legend>
          Acabamento: <strong>{variante.acabamento}</strong>
        </legend>
        <div className="opcoes__amostras">
          {acabamentos.map((acabamento) => (
            <label key={acabamento} title={acabamento}>
              <input
                type="radio"
                name="acabamento"
                checked={acabamento === variante.acabamento}
                onChange={() => escolherAcabamento(acabamento)}
              />
              <span className="opcoes__cor" style={{ background: fundoDaAmostra(acabamento) }} />
              <span className="so-leitor">{acabamento}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Medida (altura × largura)</legend>
        <div className="opcoes__medidas">
          {medidas.map((opcao) => (
            <label key={opcao.id}>
              <input
                type="radio"
                name="medida"
                checked={opcao.id === variante.id}
                onChange={() => setVariante(opcao)}
              />
              <span>{formatarMedida(opcao)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="opcoes__pedido">
        <label>
          Quantidade
          <input
            type="number"
            min="1"
            inputMode="numeric"
            value={quantidade}
            onChange={(evento) => setQuantidade(evento.target.value)}
            onBlur={() => setQuantidade(String(pecas))}
          />
        </label>
        <a
          className="opcoes__botao"
          data-origem="pagina_produto"
          href={linkWhatsApp(mensagem)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Solicitar orçamento
        </a>
      </div>

      <div className="opcoes__detalhes">
        <p>
          <strong>Material:</strong> cerâmica, feita à mão.
        </p>
        <p>
          <strong>Outras cores:</strong> sob consulta.
        </p>
        <p>
          <strong>Código:</strong> {produto.codigo}
        </p>
        <p>{produto.descricao}</p>
      </div>
    </div>
  )
}
