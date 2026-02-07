const Checkout = () => {
  return (
    <div className="checkout-box">
      <h2>Delivery Address</h2>

      <input placeholder="Full Name" />
      <input placeholder="Mobile Number" />
      <input placeholder="Address" />

      <button className="btn btn-primary">Confirm Order</button>
    </div>
  );
};

export default Checkout;

