import styled from 'styled-components'
import { Link } from 'react-router-dom'
//para usar JavaScript dentro da function do React tem que estar dentro de {}

const Opcao = styled.li`
    font-size: 16px;
    display: flex;
    justify-content: center;
    text-align: center;
    align-items: center;
    padding: 0 5px;
    cursor: pointer;
    height: 100%;
    min-width: 120px;
`

const Opcoes = styled.ul`
 display: flex;
`

const textoOpcoes = ['Categorias', 'Favoritos', 'Estante']

function OpcoesHeader() {
    return (
        <Opcoes>
            {/* <ul> (Unordered List) Lista não ordenada */}
            {/* <li> (List Item) */}
            {/* <li className='opcao'><p>CATEGORIAS</p></li>
            <li className='opcao'><p>MINHA ESTANTE</p></li>
            <li className='opcao'><p>FAVORITOS</p></li> */}
            {textoOpcoes.map((texto) => (
                <Link to={`/${texto.toLowerCase()}`}><Opcao>{texto}</Opcao></Link>
            ))
            }
        </Opcoes >

    )
}

export default OpcoesHeader;
