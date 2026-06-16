const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  placeOrder,
  getOrders,
  updateOrderStatus
} = require("../controllers/orderController");

router.post("/", protect, placeOrder);
router.get("/", protect, getOrders);
router.put("/:id", protect, updateOrderStatus);

module.exports = router;