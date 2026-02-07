import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { cart } = useCart();
  const { user, login, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">VKart</Link>
        <input
          type="text"
          placeholder="Search for products..."
          className="search-box"
        />
      </div>

      <div className="nav-right">
        {!user ? (
          <button className="btn btn-primary" onClick={() => login("user@mail.com")}>
            Login
          </button>
        ) : (
          <button className="btn btn-danger" onClick={logout}>
            Logout
          </button>
        )}

        <Link to="/cart" className="cart-link">
          🛒 Cart <span>{cart.length}</span>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;

