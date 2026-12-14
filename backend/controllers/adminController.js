
const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

// ==========================================
// 1. Get Admin Dashboard Statistics
// ==========================================
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "user",
    });

    const totalProducts = await Product.countDocuments({
      isActive: true,
    });

    const totalOrders = await Order.countDocuments();

    const revenueResult = await Order.aggregate([
      {
        $match: {
          orderStatus: { $ne: "CANCELLED" },
          paymentStatus: "PAID",
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalPrice" },
        },
      },
    ]);

    const totalRevenue =
      revenueResult.length > 0
        ? revenueResult[0].totalRevenue
        : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue,
      },
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics.",
    });
  }
};

// ==========================================
// 2. Get All Customers
// ==========================================
const getAllCustomers = async (req, res) => {
  try {
    const customers = await User.find({
      role: "user",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: customers.length,
      customers,
    });
  } catch (error) {
    console.error("Get Customers Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch customers.",
    });
  }
};

// ==========================================
// 3. Get All Orders
// ==========================================
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get Admin Orders Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch orders.",
    });
  }
};

// ==========================================
// 4. Get All Products for Admin
// ==========================================
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Get Admin Products Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch products.",
    });
  }
};

// ==========================================
// 5. Create Product
// ==========================================
const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      oldPrice,
      rating,
      description,
      image,
      badge,
      stock,
    } = req.body;

    if (
      !name ||
      !category ||
      price === undefined ||
      !description ||
      !image ||
      stock === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required product fields.",
      });
    }

    const product = await Product.create({
      name,
      category,
      price,
      oldPrice,
      rating,
      description,
      image,
      badge,
      stock,
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully!",
      product,
    });
  } catch (error) {
    console.error("Create Product Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to add product.",
    });
  }
};

// ==========================================
// 6. Update Product
// ==========================================
const updateProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      oldPrice,
      rating,
      description,
      image,
      badge,
      stock,
      isActive,
    } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    if (name !== undefined) product.name = name;
    if (category !== undefined) product.category = category;
    if (price !== undefined) product.price = price;
    if (oldPrice !== undefined) product.oldPrice = oldPrice;
    if (rating !== undefined) product.rating = rating;
    if (description !== undefined) product.description = description;
    if (image !== undefined) product.image = image;
    if (badge !== undefined) product.badge = badge;
    if (stock !== undefined) product.stock = stock;
    if (isActive !== undefined) product.isActive = isActive;

    const updatedProduct = await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully!",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Update Product Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update product.",
    });
  }
};

// ==========================================
// 7. Delete Product (Soft Delete)
// ==========================================
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    product.isActive = false;

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product deleted successfully!",
    });
  } catch (error) {
    console.error("Delete Product Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to delete product.",
    });
  }
};


const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const allowedStatuses = [
      "PLACED",
      "CONFIRMED",
      "SHIPPED",
      "DELIVERED",
      "CANCELLED",
    ];

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status.",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    order.orderStatus = orderStatus;
    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated successfully!",
      order,
    });
  } catch (error) {
    console.error("Update Order Status Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update order status.",
    });
  }
};

// ==========================================
// Export All Controller Functions
// ==========================================
module.exports = {
  getDashboardStats,
  getAllCustomers,
  getAllOrders,
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  updateOrderStatus,
};
