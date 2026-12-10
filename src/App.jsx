import { useState } from 'react'
import produtos from './produtos.js'

function App() {
  const [carrinho, setCarrinho] = useState(0)

  return (
    <>
      <header>
        <strong>🛒 Lojinha do Luan</strong>
        <nav>
          <a href="#produtos">Produtos</a>
          <a href="#precos">Preços</a>
          <span key={carrinho} className="contador">🛍️ {carrinho}</span>
        </nav>
      </header>

      <div className="faixa">
        <p>🎉 Promoção de fim de semestre · Parcele em até 10x · Quem comprar não ganha presença · 🎉</p>
      </div>

      <main>
        <section className="apresentacao">
          <span className="selo">Vale nota 10!</span>
          <h1>Bem-vindo à Lojinha do Luan!</h1>
          <p className="balao">👨‍🏫 "Pode escolher, turma! Aqui tem desconto, só não tem ponto extra."</p>
          <a className="botao" href="#produtos">Bora comprar! 🚀</a>
        </section>

        <section id="produtos">
          <h2>🔥 Ofertas do professor</h2>
          <div className="lista">
            {produtos.map((produto) => (
              <article key={produto.id}>
                <span className="etiqueta">{produto.selo}</span>
                <img src={produto.imagem} alt={produto.nome} />
                <div>
                  <h3>{produto.nome}</h3>
                  <p>{produto.descricao}</p>
                  <strong>{produto.preco}</strong>
                  <button onClick={() => setCarrinho(carrinho + 1)}>Eu quero! 🤩</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="precos">
          <h2>📋 Cola de preços</h2>
          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Preço</th>
                <th>Parcelamento</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.id}>
                  <td>{produto.nome}</td>
                  <td>{produto.preco}</td>
                  <td>{produto.parcelamento}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>

      <footer>
        <p>Lojinha do Luan - 2026 · Nenhuma div foi maltratada sem necessidade 😅</p>
      </footer>
    </>
  )
}

export default App
