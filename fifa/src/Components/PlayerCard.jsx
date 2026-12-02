
import Card from "react-bootstrap/Card";

const PlayerCard = ({player}) => {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={player.imageUrl} />
      <Card.Body>
        <Card.Title>{player.name}</Card.Title>
        <Card.Text>
          team : <strong>{player.team}</strong><br />
          nationality<strong>{player.nationality}</strong><br />
          jerseyNumber <strong>{player.jerseyNumber}</strong><br />
          age <strong>{player.age}</strong> 
        </Card.Text>
        
      </Card.Body>
    </Card>
  );
};

export default PlayerCard;
