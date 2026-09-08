import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { GetInfo } from "./api.jsx";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const { handleAddToCart } = useOutletContext();
  useEffect(() => {
    GetInfo().then((data) => {
      setProducts(data);
    });
  }, []);

  return (
    <>
      <div className="card-container">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.thumbnail} alt={product.title} />
            <p className="price">Price: ${product.price}</p>
            <p className="name"> {product.title}</p>
            <p className="description">{product.description}</p>
            <button
              className="add-to-cart"
              onClick={() => handleAddToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
