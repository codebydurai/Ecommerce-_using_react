import { useCart } from "../contexts/CartContext";
import { Link } from "react-router-dom";


const CartPage = () => {
  const { cart, removeFromCart } = useCart();

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.map(item => (
        <div key={item.id}>
          <h4>{item.title}</h4>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <Link to="/checkout">Proceed to Checkout</Link>
    </div>
  );
};

export default CartPage;
