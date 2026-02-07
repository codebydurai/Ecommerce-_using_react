import { useProducts } from "../hooks/useProducts";
import ProductCard from "./ProductCard";

const ProductList = () => {
  const { products, loading } = useProducts();

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;


