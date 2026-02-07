import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <div className="card-body">
        <h4>{product.title.slice(0, 45)}...</h4>
        <p className="price">₹{(product.price * 80).toFixed(0)}</p>

        <div className="card-actions">
          <button className="btn btn-primary" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
          <Link to={`/product/${product.id}`} className="view-btn">
            View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;



