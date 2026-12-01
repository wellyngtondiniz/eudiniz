import imagem from './assets/pessoa.png'

function Perfil() {
  return (
    <section className="perfil">
      <div className="texto">
        <h1>Wellyngton Diniz </h1>
        <h2>Sou desenvolvedor web</h2>
        <button className="botao">Saiba mais</button>
      </div>
      {/* Imagem do lado direito */}
      <div className="imagem">
      <img src={imagem} alt="Ilustração de programador" />
      </div>
    </section>
  )
}

export default Perfil
