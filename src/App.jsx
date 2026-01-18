import React,{ useEffect, useState } from 'react'
import "./App.css";
function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
 
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => setProducts(data));
  }, []);
  const addToCart = (product) => {
    const isAlreadyInCart = cart.some(
      (item) => item.id === product.id
    );
    if(isAlreadyInCart){
      alert("Item already added to the cart");
      return;
    }
    setCart([...cart, product]);
  };
  const removeFromCart = (indexToRemove) => {
    const updatedCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(updatedCart);
  };
  return (
    <>
    <div className='header'>
      <h1 onClick={() => setShowCart(false)} style={{cursor:"pointer"}}>Products</h1>
      <h1 onClick={() => setShowCart(true)} style={{cursor:"pointer"}}>🛒Cart {cart.length}</h1>
      </div>
      <div className="product-container">
        {showCart ? (
          cart.length === 0 ? (
          <h2>Your cart is empty</h2>
        ) : (
          cart.map((item, index) => (
            <div className='product-card' key={index}>
              <img src={item.image} width="100" />
              <h3>{item.title}</h3>
              <p>₹ {item.price}</p>
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))
        )
        ) : (
      products.map((product) => (
        <div className="product-card" key={product.id} >
          <img src={product.image} alt={product.title} width="100" />
          <h3>{product.title}</h3>
          <p>₹ {product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))
        )}
      {/* <h2>Cart Items: {cart.length}</h2> */}
      </div>
    </>
  );
}

export default App;
