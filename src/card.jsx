import { useOutletContext } from "react-router";

export default function Cart() {
  const { cartItems, deleteItem, total } = useOutletContext();

  return (
    <div className="cart-layout">
      <div className="card-container">
        {cartItems.map((product) => (
          <div className="card" key={product.id}>
            <button
              className="remove-from-cart"
              onClick={() => deleteItem(product.id)}
            >
              X
            </button>

            <img src={product.thumbnail} alt={product.title} />

            <p className="price">${product.price}</p>

            <p className="name">{product.title}</p>

            <p>Quantity: {product.quantity}</p>
          </div>
        ))}
      </div>

      <div className="order-summary">
        <h2>Total: $ {total.toFixed(2)}</h2>

        <button className="buy-now">Buy Now</button>
      </div>
    </div>
  );
}
