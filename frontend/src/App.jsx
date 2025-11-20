import CharactersProvider from "./context/CharactersContext"
import AppRouter from "./components/AppRouter"

function App() {

  return (
    <CharactersProvider>
      <AppRouter />
    </CharactersProvider>
  )
}

export default App
