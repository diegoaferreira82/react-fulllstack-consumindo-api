import Pesquisa from '../componentes/Pesquisa'
import styled from 'styled-components'

//no react todo componente é uma função
//  <Logo></Logo> ou <Logo/> pois não tem filhos dentro dele 

const AppContainer = styled.div`
// é um componente e ja com css embutido
   width: 100vw;
   height: 100vw;
   background-image: linear-gradient(90deg, #002F52 35%, #326589);

  ul {
      display: flex;
}
`

function Favoritos() {
  return (
    <AppContainer>
      <Pesquisa />
    </AppContainer>
  );
}


export default Favoritos;

