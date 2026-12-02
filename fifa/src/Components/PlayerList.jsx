import { players } from "../player" 

import PlayerCard from "./PlayerCard"

const PlayerList = () => {
  return (
    <div className="d-flex justify-content-center gap-5 my-5 align-items-center ">
 {players.map ((player) => (
    <PlayerCard player={player} Key={player.id}/> 
 ))} 
    </div>
  )
}

export default PlayerList