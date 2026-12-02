import Navigation from "./Components/Navigation"
import PlayerCard from "./Components/PlayerCard" 
import PlayerList from "./Components/PlayerList"


const App = () => {
  return (
    <div>
      <Navigation/>
      <h1 className="text-center">Best Players</h1>
      <PlayerList />
    </div>
  )
}

export default App
