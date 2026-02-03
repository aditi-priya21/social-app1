import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../style/nike.css";

const Nike = () => {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  const [dbProducts, setDbProducts] = useState([]);

  const icon = [
    "fa-brands fa-facebook",
    "fa-brands fa-linkedin",
    "fa-brands fa-square-twitter",
  ];

  //  Existing static products (will NOT be deleted)
  const staticProducts = [
    { id: 1, img: "/images/jeans.avif", name: "jeans", price: 50 },
    { id: 2, img: "/images/nike.jpg", name: "nike", price: 70 },
    { id: 3, img: "/images/tops.jpg", name: "tops", price: 40 },
    { id: 4, img: "/images/zara.jpg", name: "zara", price: 8500 },
    { id: 5, img: "/images/frock.jpg", name: "frock", price: 60 },
    { id: 6, img: "/images/adidas.jpeg", name: "adidas", price: 75 },
    { id: 7, img: "/images/jeans.avif", name: "jeans", price: 50 },
    { id: 8, img: "/images/nike.jpg", name: "nike", price: 70 },
  ];

  //  FETCH PRODUCTS FROM MONGO (added by admin)
  const loadDBProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/product/all");
      const data = await res.json();
      setDbProducts(data);
    } catch (err) {
      console.log("Error loading Mongo products:", err);
    }
  };

  useEffect(() => {
    loadDBProducts();
  }, []);

  const handleToggle = () => setShowAll(!showAll);

  const goToDetail = (productName) => {
    if (productName === "jeans") {
      navigate("/detail");
    } else {
      navigate("/404");
    }
  };

  const addToCart = async (item) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    const res = await fetch("http://localhost:5000/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        productId: item._id || item.id,
        name: item.name,
        price: item.price,
        img: item.img,
      }),
    });

    const data = await res.json();
    alert(data.msg);
  };

  //  DELETE PRODUCT (Only DB products)
  const deleteProduct = async (id) => {
    const isAdmin = localStorage.getItem("role") === "admin";

    if (!isAdmin) return alert("Only admin can delete products!");

    const res = await fetch(`http://localhost:5000/products/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    alert(data.msg);
    loadDBProducts(); // refresh products
  };

  const renderProduct = (item, isDB = false) => (
    <div key={item._id || item.id} className="picture1">
      <img src={item.img} alt="" />
      <p>{item.name}</p>
      <p>₹{item.price}</p>

      <button onClick={() => goToDetail(item.name)}>Detail</button>
      <button onClick={() => addToCart(item)}>Add to Cart</button>

      {/*  Show delete only for DB items & admin */}
      {isDB && localStorage.getItem("role") === "admin" && (
        <button
          style={{ background: "red", color: "white" }}
          onClick={() => deleteProduct(item._id)}
        >
          Delete
        </button>
      )}
    </div>
  );

  return (
    <>
      <nav>
        <div className="navIcon">
          {icon.map((iconElem, iconId) => (
            <div key={iconId}>
              <i className={iconElem}></i>
            </div>
          ))}
        </div>

        <div>
          <i>
            <b>
              <u>Nike</u>
            </b>
          </i>
        </div>

        <div className="account">
          <i className="fa-solid fa-user"></i>
        </div>

        <button onClick={() => navigate("/cart")}> Cart</button>
      </nav>

      {/*  STATIC PRODUCTS FIRST */}
      <div className="picture">
        {staticProducts.slice(0, 4).map((p) => renderProduct(p))}
      </div>

      <button
        style={{ border: "none", cursor: "pointer" }}
        onClick={handleToggle}
      >
        {showAll ? "Hide All---" : "View All---"}
      </button>

      {showAll && (
        <>
          <div className="picture">
            {staticProducts.slice(4).map((p) => renderProduct(p))}
          </div>

          {/*  MONGO DB PRODUCTS */}
          <h2 style={{ marginTop: "30px" }}></h2>

          <div className="picture">
            {dbProducts.length > 0
              ? dbProducts.map((p) => renderProduct(p, true))
              : <p></p>}
          </div>
        </>
      )}
    </>
  );
};

export default Nike;
