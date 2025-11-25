
import "./favorites.css";

function Favorites({ favorites, removeFromFavorites }) {

  return (
    <div>
      <h1>⭐ Favorites</h1>

      <div className="favorites-grid">
        {favorites.length === 0 && <p>No favorites yet.</p>}

        {favorites.map((fav) => (
          <div key={fav.id} className="card">
            <img src={fav.image} alt={fav.name} />
            <h3>{fav.name}</h3>

            <button 
              className="remove-btn"
              onClick={() => removeFromFavorites(fav.id)}
            >
              ❌ Remove
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
