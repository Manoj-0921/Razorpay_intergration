import React, { useState } from "react";
import axios from "axios";

import "../style/Products.css";

function Products({ products }) {
  const [cart, setCart] = useState([]);
  const removeItem = (product) => {
    setCart((prev) => {
      const existingItem = prev.find((items) => items.id === product.id);
      if (existingItem) {
        const updatedCart = prev.map((item) => {
          if (item.id === product.id) {
            return { ...item, quantity: item.quantity - 1 };
          }
          return item;
        });
        return updatedCart.filter((item) => item.quantity > 0);
      }
      return prev;
    });
  };
  const addItem = (product) => {
    setCart((prev) => {
      const existingItem = prev.find((items) => items.id === product.id);
      if (existingItem) {
        const updatedCart = prev.map((item) => {
          if (item.id === product.id) {
            return { ...item, quantity: item.quantity + 1 };
          }
          return item;
        });
        return updatedCart;
      }
      const updatedCart = [...prev, { ...product, quantity: 1 }];
      return updatedCart;
    });
  };

  console.log(cart, "cart");
  const totalPrice = cart.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);
  const Payment = async (totalPrice, cart) => {
    const custmorName = "sjm";
    const { data: keyData } = await axios.get("/api/v1/getkey");
    const { data: orderData } = await axios.post("/api/v1/payment/process", {
      name: custmorName,
      amount: totalPrice,
    });

    const options = {
      key: keyData.key,
      amount: orderData.order.amount,
      currency: "INR",
      name: custmorName,
      description: "Test Transaction",
      order_id: orderData.order.id,
      callback_url: "/api/v1/payment/Verfication",
      prefill: {
        name: custmorName,
        email: "sjm7008@gmail.com",
        contact: "9999999999",
      },
      // notes: {
      //   productname: product.title,
      //   productid: product.id,
      // },
      notes: {
        cart: JSON.stringify(cart),
      },
      theme: {
        color: "33fff6",
      },
    };
    console.log(options);
    const rzp = new Razorpay(options);
    rzp.open();
  };

  console.log(totalPrice, "totalPrice");

  return (
    <div className="products-container">
      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt="product" className="product-image" />
            <h3 className="product-title">{product.title}</h3>
            <p className="product-price">{product.price}</p>

            <button onClick={() => removeItem(product)} className="reomoveCart">
              -
            </button>
            <span>
              {cart.find((item) => item.id === product.id)?.quantity || 0}
            </span>
            <button onClick={() => addItem(product)} className="addToCart">
              +
            </button>
          </div>
        ))}
        {cart.length > 0 && (
          <div className="cart">
            <h2>Cart</h2>
            {cart.map((item) => (
              <div key={item.id}>
                <p>{item.title}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Price: {item.price * item.quantity}</p>
              </div>
            ))}
            <h3>Total Price: {totalPrice}</h3>
            <button
              onClick={() => {
                Payment(totalPrice, cart);
              }}
              className="pay-button"
            >
              procced with payment
            </button>
          </div>
        )}
      </div>{" "}
    </div>
  );
}

export default Products;
