const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("E-Commerce Backend Running");
});

const PORT = process.env.PORT || 5001;

app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

console.log("Before product routes");

app.use("/api/products", (req, res, next) => {
  console.log("Product route hit");
  next();
});

console.log("After product routes");
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});