import React, { useState, useEffect } from "react";
import axios from "axios";

const Add_product = () => {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");

  const [products, setProducts] = useState([]);

  //  Load products from DB
  const loadProducts = async () => {
    const res = await axios.get("http://localhost:5000/product/all");
    setProducts(res.data);
  };

  //  Runs on page load
  useEffect(() => {
    loadProducts();
  }, []);

  //  Submit new product
  const submitForm = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/product/add", {
      name, brand, price, img
    });

    alert(" Product Added");

    setName(""); 
    setBrand(""); 
    setPrice(""); 
    setImg("");

    loadProducts(); //  reload list instantly
  };

  //  Delete product
 const deleteProduct = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/product/delete/${id}`);
    alert("Product deleted");
    loadProducts(); // refresh list
  } catch (err) {
    console.log(err);
  }
};


  return (
    <div className="admin-main">
      <h2>Add Product</h2>

      {/*  Add Product Form */}
      <form onSubmit={submitForm}>
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input type="text" placeholder="Brand" value={brand} onChange={e => setBrand(e.target.value)} />
        <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
        <input type="text" placeholder="Image URL" value={img} onChange={e => setImg(e.target.value)} />
        <button type="submit">Add Product</button>
      </form>

      <hr />

      {/*  Show Products List */}
      <h3>All Products</h3>
      <div>
        {products.map((p) => (
          <div key={p._id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
            <img src={p.img} width="80" alt="" />
            <p><b>{p.name}</b></p>
            <p>Brand: {p.brand}</p>
            <p>₹{p.price}</p>

            <button 
              style={{ background: "red", color: "white" }}
              onClick={() => deleteProduct(p._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Add_product;

