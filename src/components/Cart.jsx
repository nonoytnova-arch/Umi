import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart-container">
      <div className="cart-left">
        <h2>Shopping Cart</h2>
        <hr />

        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />

            <div className="cart-item-info">
              <h4>{item.title}</h4>

              <p className="stock">In Stock</p>
              <p className="returns">Eligible for FREE Returns</p>

              <div className="price">₹{item.price}</div>

              <div className="qty-controls">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-right">
        <div className="summary-box">
          <p className="subtotal-text">
            Subtotal ({cart.length} items): <strong>₹{subtotal}</strong>
          </p>
          <button className="checkout-btn">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;


{/*import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart, total } = useCart();

  if (cart.length === 0)
    return <h2 style={{ textAlign: "center", padding: "40px" }}>Your cart is empty</h2>;

  return (
   <div className="cart-container">
  <div className="cart-items">
    {cart.map((item) => (
      <div key={item.id} className="cart-item">
        <img src={item.image} alt="" />

        <div className="item-info">
          <h3>{item.title}</h3>
          <p className="price">₹{Math.round(item.price * 80)}</p>

          <div className="qty-controls">
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>

          <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      </div>
    ))}
  </div>

  <div className="cart-summary">
    <h2>Subtotal ({cart.length} items)</h2>
    <h1>₹{total}</h1>
    <button className="checkout-btn">Proceed to Checkout</button>
  </div>
</div>

  );
}

export default Cart;*/}
