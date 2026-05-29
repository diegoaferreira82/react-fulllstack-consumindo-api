//compementes são funções que retornam um JSX
//eles se tornam tags HTML.
import logo from '../../imagens/logo.svg';
import styled from 'styled-components'

const LogoContainer = styled.div`
    display:flex;
    font-size: 30px; 
    align-items: center;
`

const LogoImg = styled.img`
    margin-right: 10px;
`

function Logo() {
    return (
        <LogoContainer>
            <LogoImg
                src={logo}
                alt='Logotipo'
                className='logo-img'>
            </LogoImg>
            <p><strong>Livraria</strong></p>
        </LogoContainer>
    )

}

export default Logo;