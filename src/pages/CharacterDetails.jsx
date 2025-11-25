import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./details.css";

function CharacterDetails() {
  const { id } = useParams();
  const [char, setChar] = useState(null);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((res) => res.json())
      .then((data) => setChar(data));
  }, [id]);

  if (!char) return <p>Loading...</p>;

  return (
    <div>
      <h1>{char.name}</h1>
      <img src={char.image} alt={char.name} />

      <p>Species: {char.species}</p>
      <p>Gender: {char.gender}</p>
      <p>Origin: {char.origin?.name}</p>
      <p>Location: {char.location?.name}</p>
    </div>
  );
}

export default CharacterDetails;
