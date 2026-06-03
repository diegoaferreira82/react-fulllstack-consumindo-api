import styled from 'styled-components'
import livroImg from '../imagens/livro.png'

//no react todo componente é uma função
//  <Logo></Logo> ou <Logo/> pois não tem filhos dentro dele 

const AppContainer = styled.div`
    width: 100vw;
    height: 100vh;
    background-image: linear-gradient(90deg,#002F52 35%,#326589 165%);
`

const ResultadoContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
`

const Resultado = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 20px 0;
    cursor: pointer;
    text-align: center;
    padding: 0 100px;
    p {
        width: 200px;
        color: #FFF;
    }
    img {
        width: 100px;
    }
    &:hover {
        border: 1px solid white;
    }
`

const Titulo = styled.h2`
    color: #FFF;
    font-size: 36px;
    text-align: center;
    width: 100%;
    padding-top: 35px
`

function Categorias() {
    return (
        <AppContainer>
            <div>
                <Titulo>Aqui estão as Categorias</Titulo>
                <ResultadoContainer>
                    <Resultado>
                        <p>Categoria 1</p>
                        <img src={livroImg} alt='Livro' />
                    </Resultado>
                    <Resultado>
                        <p>Categoria 2</p>
                        <img src={livroImg} alt='Livro' />
                    </Resultado>
                    <Resultado>
                        <p>Categoria 3</p>
                        <img src={livroImg} alt='Livro' />
                    </Resultado>
                    <Resultado>
                        <p>Categoria 4</p>
                        <img src={livroImg} alt='Livro' />
                    </Resultado>
                </ResultadoContainer>
            </div>
        </AppContainer>
    );
}


export default Categorias;