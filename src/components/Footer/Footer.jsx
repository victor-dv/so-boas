import "./Footer.css"

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h4>Só boas</h4>
          <p>Sua fonte confiável para notícias sustentáveis e cosnciente. Informação que faz a diferença para um mundo melhor</p>
          <div>
            <a href="">📘</a>
            <a href="">🐦</a>
            <a href="">📸</a>
            <a href="">💼</a>
          </div>
        </div>


        <div className="footer-section">
          <h4>Categorias</h4>
          <ul>
            <li>
              <a href="">Mundo</a>
            </li>
            <li>
              <a href="">Saúde</a>

            </li>
            <li>
              <a href="">Educação</a>

            </li>
            <li>
              <a href="">Tecnologia</a>

            </li>
          </ul>
        </div>


        <div className="footer-section">
          <h4>Sobre</h4>
          <ul>
            <li>
              <a href="">Nossa missão</a>
            </li>
            <li>
              <a href="">Equipe</a>
            </li>
            <li>
              <a href="">Contato</a>
            </li>
            <li>
              <a href="">Política de privacidade</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Newsletter</h4>
          <p>Receba as últimas notícias diretamente no seu e-mail</p>

          <div className="newsletter-form">
            <input type="email" placeholder="Seu e-mail" />
            <button>Inscrever</button>
          </div>
        </div>
      </div>
    </footer>
  )
}