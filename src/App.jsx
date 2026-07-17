import './App.css'
import Card from './components/Card'
function App () {
// lógica do componente
  console.log("Executando a partir da lógica do componente")

  function btnComprar () {
    confirm("Deseja comprar esse curso?")
  }

  function btnInserir () {
    confirm("Deseja inserir este curso no carrinho")
  }
  return (
    <>
      <Card rosa titulo="Desenvolvimento FullStack" professor="Nayara Calenzo" desc="Comprar" onclick={btnComprar}/>
      <Card titulo="Marketing Digital" desc="Inserir" onclick={btnInserir}/>
      <Card titulo="Inteligencia Artificial" desc="Adicionar ao carrinho"/>
      <Card titulo="DevOps" desc="adquirir"/>

    </>
  );
}

export default App
