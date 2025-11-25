import { Link } from "react-router-dom";
import "./CharacterCard.css";

function CharacterCard({ character, favorites, setFavorites }) {

  const addToFavorites = () => {
    // Проверка дали веќе постои
    const alreadyAdded = favorites.some(fav => fav.id === character.id);
    if (alreadyAdded) return;

    const updatedFavorites = [...favorites, character];
    setFavorites(updatedFavorites);

    // Зачувај во localStorage
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <div className="card">
      <img src={character.image} alt={character.name} />
      <h3>{character.name}</h3>
      <p>Status: {character.status}</p>

      <button onClick={addToFavorites}>⭐ Add to Favorites</button>

      <br />
      <Link to={`/characters/${character.id}`}>More details</Link>
    </div>
  );
}

export default CharacterCard;
