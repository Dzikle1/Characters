import { Link } from "react-router-dom";

function Navbar({ onSearch }) {
  return (
    <nav className="navbar">
      <Link to="/characters">Characters</Link>
      <Link to="/favorites">Favorites</Link>

      <input
        type="text"
        placeholder="Search characters..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </nav>
  );
}

export default Navbar;
