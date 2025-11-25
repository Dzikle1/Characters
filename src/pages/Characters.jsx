
import { useEffect, useState } from "react";
import CharacterCard from "../components/CharacterCard";
import "./characters.css";

function Characters({ searchTerm, favorites, setFavorites }) {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    let url = "https://rickandmortyapi.com/api/character";

    if (searchTerm) {
      url = `https://rickandmortyapi.com/api/character?name=${searchTerm}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.results || []);
      });
  }, [searchTerm]);

  return (
    <div className="characters-grid">
      {characters.map((char) => (
        <CharacterCard 
          key={char.id} 
          character={char} 
          favorites={favorites}
          setFavorites={setFavorites}
        />
      ))}
    </div>
  );
}

export default Characters;
