import perfil from '../../imagens/perfil.svg';
import sacola from '../../imagens/sacola.svg'
import styled from 'styled-components'
import { Link } from 'react-router-dom'

const icones = [perfil, sacola]

const Icone = styled.li`
    margin-right: 40px;
    width: 25px;
`
const Icones = styled.ul`
    display: flex;
    align-items: center;
`

// function IconesHeader() {
//     return (
//         <Icones>
//             {icones.map((icone) => (
//                 <Icone><img src={icone} alt='Icone'></img></Icone>
//             ))}
//         </Icones>
//     )
// }

function IconesHeader() {
    return (
        <Icones>
            {icones.map((icone) => (
                icone === perfil ? (
                    <Icone key={icone}>
                        <Link to='mailto:teste@teste.com'><img src={icone} alt='Icone'></img></Link>
                    </Icone>
                ) : (
                    <Icone key={icone}><img src={icone} alt='Icone'></img></Icone>
                )
            ))}
        </Icones>
    )
}

export default IconesHeader;