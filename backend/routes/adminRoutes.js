
const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getAllCustomers,
  getAllOrders,
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  updateOrderStatus,
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Admin authentication and authorization
router.use(protect);
router.use(admin);

// Dashboard
router.get("/stats", getDashboardStats);

// Customers
router.get("/customers", getAllCustomers);

// Orders
router.get("/orders", getAllOrders);

// Products
router.get("/products", getAllProducts);
router.post("/products", createProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);
router.get("/orders", getAllOrders);
router.patch("/orders/:id/status", updateOrderStatus);

module.exports = router;
