import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { GetInfo } from "./api.jsx";

export default function Shop() {
  const initialValue = "all";
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState(initialValue);
  const { handleAddToCart } = useOutletContext();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    GetInfo().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((product) => product.category === category);
  function handleChange(e) {
    setCategory(e.target.value);
  }
  return (
    <>
      <div className="list">
        <select value={category} onChange={handleChange}>
          <option value="all">All products</option>
          <option value="beauty">Beauty</option>
          <option value="fragrances">Fragrances</option>
          <option value="furniture">Furniture</option>
          <option value="groceries">Groceries</option>
          <option value="laptops">Laptops</option>
          <option value="mens-shirts">Men's Shirts</option>
          <option value="mens-shoes">Men's Shoes</option>
          <option value="mens-watches">Men's Watches</option>
          <option value="mobile-accessories">Mobile Accessories</option>
          <option value="motorcycle">Motorcycle</option>
          <option value="skin-care">Skin Care</option>
          <option value="smartphones">Smartphones</option>
          <option value="sports-accessories">Sports Accessories</option>
          <option value="sunglasses">Sunglasses</option>
          <option value="tablets">Tablets</option>
          <option value="tops">Tops</option>
          <option value="vehicle">Vehicle</option>
          <option value="womens-bags">Women's Bags</option>
          <option value="womens-dresses">Women's Dresses</option>
          <option value="womens-jewellery">Women's Jewellery</option>
          <option value="womens-shoes">Women's Shoes</option>
          <option value="womens-watches">Women's Watches</option>
        </select>
      </div>
      <div className="card-container">
        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          filteredProducts.map((product) => (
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
          ))
        )}
      </div>
    </>
  );
}
