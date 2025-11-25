import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Characters from "./pages/Characters";
import Favorites from "./pages/Favorites";
import CharacterDetails from "./pages/CharacterDetails";
import Navbar from "./components/Navbar";

function App() {
  // search
  const [searchTerm, setSearchTerm] = useState("");

  // FAVORITES STATE
  const [favorites, setFavorites] = useState([]);

  // REMOVE FAVORITE FUNCTION
  const removeFromFavorites = (id) => {
    setFavorites(favorites.filter((item) => item.id !== id));
  };

  return (
    <>
      {/* Navbar добива setSearchTerm */}
      <Navbar onSearch={setSearchTerm} />

      <Routes>
        {/* Главна страница */}
        <Route
          path="/characters"
          element={
            <Characters 
              searchTerm={searchTerm} 
              favorites={favorites}
              setFavorites={setFavorites}
            />
          }
        />

        {/* Детали */}
        <Route path="/characters/:id" element={<CharacterDetails />} />

        {/* Favorites */}
        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              removeFromFavorites={removeFromFavorites}
            />
          }
        />

        {/* Default route */}
        <Route
          path="*"
          element={
            <Characters 
              searchTerm={searchTerm} 
              favorites={favorites}
              setFavorites={setFavorites}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
