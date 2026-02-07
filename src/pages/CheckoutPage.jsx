import { useState } from "react";

const CheckoutPage = () => {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order placed successfully!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Checkout</h2>
      <input
        type="text"
        placeholder="Full Name"
        required
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Place Order</button>
    </form>
  );
};

export default CheckoutPage;
