import { FaShoppingCart, FaSearch } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Cosmic Beauty ✨
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Products</li>
        <li>Brands</li>
        <li>Offers</li>
        <li>Contact</li>
      </ul>

      <div className="nav-icons">
        <FaSearch />
        <FaShoppingCart />

        <button className="login-btn">
          Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;