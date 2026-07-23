import './App.css'
import Card from './components/Card'
import Section from './components/Section'
import { cursos } from './API/cursos'

function App () {
// lógica do componente
  console.log("Executando a partir da lógica do componente")

  function btnComprar (curso) {
    confirm(`Deseja comprar o curso de ${curso}?`)
  }

  return (
    <>
      <Section titulo="Cursos disponíveis">
        {cursos.map((curso, index) => (
          <Card
          // key={curso.id}
            key={index}
            titulo={curso.curso}
            desc="Comprar"
            onclick={() => btnComprar(curso.curso)}
            professor={curso.professor || undefined}
          />
        ))}
      </Section>
      <Section titulo="Curso de curta duração" textAlign="left"></Section>
    </>
  );
}

export default App
