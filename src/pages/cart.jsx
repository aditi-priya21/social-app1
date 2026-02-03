import React, { useEffect, useState } from "react";

const Cart = () => {
  const [items, setItems] = useState([]);
  const userId = localStorage.getItem("userId");

  //  Fetch cart items
  const fetchCart = async () => {
    if (!userId) return;
    const res = await fetch(`http://localhost:5000/cart/${userId}`);
    const data = await res.json();
    setItems(data);
  };

  //  Remove item
  const removeItem = async (productId) => {
    await fetch("http://localhost:5000/cart/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, productId }),
    });
    fetchCart();
  };

  //  Update quantity
  const updateQty = async (productId, newQty) => {
    if (newQty < 1) return; // stop below 1

    await fetch("http://localhost:5000/cart/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, productId, qty: newQty }), //  send "qty"
    });
    fetchCart();

    
  };

  //  Load on start
  useEffect(() => {
    fetchCart();
  }, []);

  //  total price
  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {items.length === 0 ? (
        <h3>No items in cart</h3>
      ) : (
        <div>
          {items.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid gray",
                margin: "10px",
                padding: "10px",
              }}
            >
              <img src={item.img} alt="" width="120" />

              <h3>{item.name}</h3>
              <p>Price: ${item.price}</p>

              <div>
                <button onClick={() => updateQty(item.productId, item.qty - 1)}>
                  -
                </button>
                <span style={{ margin: "10px" }}>{item.qty}</span>
                <button onClick={() => updateQty(item.productId, item.qty + 1)}>
                  +
                </button>
              </div>

              <button
                style={{
                  marginTop: "10px",
                  background: "red",
                  color: "white",
                }}
                onClick={() => removeItem(item.productId)}
              >
                Remove
              </button>
            </div>
          ))}

          <h2>Total: ${total}</h2>
        </div>
      )}
    </div>
  );
};

export default Cart;
