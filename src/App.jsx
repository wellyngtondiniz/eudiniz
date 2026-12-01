import './App.css'
import Perfil from './Perfil'
import Sobre from './Sobre'
import Rodape from './Rodape'
import Projetos from './Projetos/Projeto.jsx'
import { useState } from 'react'

function App(props) {
  //Array
  const [projetos, setProjetos] = useState([
    { linkprojeto: "site", caminhodaimg: "src/assets/google.jpg" },
    { linkprojeto: "site", caminhodaimg: "src/assets/z1000.jpeg" },
    { linkprojeto: "site", caminhodaimg: "src/assets/community.jpg" }
  ])

  let links = [
    { href: "https://www.google.com/", nome: "Home" },
    { href: "https://www.youtube.com/@wellyngtondinizti", nome: "Sobre mim" },
    { href: "https://web.facebook.com/", nome: "Projetos" }
  ]

  return (
    <div className="pagina">
      <nav className="menu">
        <span className="logo">@wellyngton.diniz</span>

        <ul className='links'>{
          links.map((itens) => {
            return <li> <a href={itens.href}> {itens.nome} </a></li>
          })
        }
        </ul>
      </nav>

      <main className="conteudo">
        <Perfil />     {/* Mostra a seção de perfil */}
        <Sobre />      {/* Mostra a seção sobre você */}
        <Projetos projetos={projetos} />
      </main>

      <Rodape />{/* Rodapé — parte de baixo da página */}

    </div>
  )
}
export default App
