import { useCart } from "../contexts/CartContext";
import { Link } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * 80, 0);

  return (
    <div className="cart-page">
      <div className="cart-items">
        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} />
            <div>
              <h4>{item.title}</h4>
              <p>₹{(item.price * 80).toFixed(0)}</p>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="price-box">
        <h3>Price Details</h3>
        <p>Total: ₹{total.toFixed(0)}</p>
        <Link to="/checkout" className="btn btn-primary">
          Place Order
        </Link>
      </div>
    </div>
  );
};

export default Cart;

