import './Projeto.css'

function Projetos(props) {
    const projetos = props.projetos //Acessa os projetos de props e amarzena em uma variavel de chamada (projetos)
    return (
        <section className="secao-projeto">
            <h1>Projetos</h1>
            <ul className='Lista-de-projetos'>
                {
                    projetos.map((projetodavez, indice) => {
                        return (
                            <li key={indice}> 
                                <a href={projetodavez.linkprojeto}>Link do projeto</a>
                                <img src={projetodavez.caminhodaimg} alt="" />
                            </li>
                        )
                    })
                }
            </ul>
        </section>
    )
}

export default Projetos



