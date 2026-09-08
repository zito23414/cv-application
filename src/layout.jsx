import { Outlet, Link } from "react-router";
import { useState } from "react";
import "./styles.css";

export default function Layout() {
  const [cartItems, setCartItems] = useState([]);
  function handleAddToCart(product) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  }
  function calculateTotalPrice() {
    const total = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
    return total;
  }

  function deleteItem(productId) {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId),
    );
  }

  return (
    <>
      <header className="header">
        <h1>Welcome to my shopping cart</h1>

        <nav className="links">
          <Link to="/" className="nav-button">
            Home
          </Link>

          <Link to="/shop" className="nav-button">
            Shop
          </Link>

          <Link to="/card" className="nav-button">
            Cart
          </Link>
        </nav>
      </header>

      <main>
        <Outlet
          context={{
            cartItems,
            handleAddToCart,
            deleteItem,
            total: calculateTotalPrice(),
          }}
        />
      </main>
    </>
  );
}
