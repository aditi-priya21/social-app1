const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

/* ========= MODELS ========= */

const ProductSchema = new mongoose.Schema({
  name: String,
  brand: String,
  price: Number,
  img: String,
});
const Product = mongoose.model("Product", ProductSchema);

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});
const User = mongoose.model("User", UserSchema);

const CartSchema = new mongoose.Schema({
  userId: String,
  productId: String,
  name: String,
  img: String,
  price: Number,
  qty: { type: Number, default: 1 }
});
const Cart = mongoose.model("Cart", CartSchema);

/* ========= PRODUCT ROUTES ========= */

// ✅ Get All Products
app.get("/product/all", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ✅ Get only Nike products
app.get("/product/nike", async (req, res) => {
  const products = await Product.find({ brand: { $regex: /nike/i }});
  res.json(products);
});

// ✅ Add Product
app.post("/product/add", async (req, res) => {
  const { name, brand, price, img } = req.body;
  const newProduct = new Product({ name, brand, price, img });
  await newProduct.save();
  res.json({ msg: "Product Added" });
});

/* ========= CART ROUTES ========= */

// ✅ Add to Cart (if product already in cart, increase qty)
app.post("/cart/add", async (req, res) => {
  try {
    const { userId, productId, name, img, price } = req.body;

    let item = await Cart.findOne({ userId, productId });

    if (item) {
      item.qty += 1;
      await item.save();
      return res.json({ msg: "Quantity increased", item });
    }

    const newItem = new Cart({
      userId,
      productId,
      name,
      img,
      price,
      qty: 1,
    });

    await newItem.save();
    res.json({ msg: "Added to cart", newItem });

  } catch (err) {
    res.status(500).json({ msg: "Add to cart failed", error: err.message });
  }
});

// ✅ Get Cart
app.get("/cart/:userId", async (req, res) => {
  const items = await Cart.find({ userId: req.params.userId });
  res.json(items);
});

// ✅ Update quantity
app.post("/cart/update", async (req, res) => {
  const { userId, productId, qty } = req.body;

  try {
    const item = await Cart.findOne({ userId, productId });

    if (!item) return res.status(404).json({ msg: "Item not found in cart" });

    item.qty = qty;
    await item.save();

    res.json({ msg: "Cart updated", item });
  } catch (err) {
    res.status(500).json({ msg: "Update failed" });
  }
});

// ✅ Delete item from cart
app.post("/cart/delete", async (req, res) => {
  const { userId, productId } = req.body;

  try {
    await Cart.findOneAndDelete({ userId, productId });
    res.json({ msg: "Item removed" });
  } catch (err) {
    res.status(500).json({ msg: "Delete failed" });
  }
});

/* ========= USER ROUTES ========= */

// ✅ Signup
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.json({ msg: "Email Already Registered" });

  await new User({ name, email, password }).save();
  res.json({ msg: "Signup Success" });
});

// ✅ Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });

  if (!user) return res.json({ msg: "Invalid Email or Password" });

  res.json({ msg: "Login Success", user });
});

// ✅ Delete Product
app.delete("/product/delete/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: "Product Deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Delete Failed" });
  }
});

/* ========= SERVER START ========= */
app.listen(5000, () => console.log("✅ Server running on port 5000"));

