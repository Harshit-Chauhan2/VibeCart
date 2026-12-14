
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import {
  Package,
  RefreshCw,
  Plus,
  X,
  Pencil,
  Trash2,
} from "lucide-react";
import "./AdminProducts.css";

const initialFormData = {
  name: "",
  category: "",
  price: "",
  oldPrice: "",
  description: "",
  image: "",
  badge: "",
  stock: "",
};

const AdminProducts = () => {
  const { token } = useAuth();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialFormData);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/api/admin/products",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProducts(response.data.products || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProducts();
    }
  }, [token]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({ ...initialFormData });
    setEditingId(null);
    setShowForm(false);
  };

  const handleOpenAddForm = () => {
    if (showForm && !editingId) {
      resetForm();
      return;
    }

    setFormData({ ...initialFormData });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEditProduct = (product) => {
    setEditingId(product._id);

    setFormData({
      name: product.name || "",
      category: product.category || "",
      price: product.price ?? "",
      oldPrice: product.oldPrice ?? "",
      description: product.description || "",
      image: product.image || "",
      badge: product.badge || "",
      stock: product.stock ?? "",
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDeleteProduct = async (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to deactivate this product?"
    );

    if (!confirmed) return;

    try {
      const response = await axios.delete(
        `http://localhost:5000/api/admin/products/${productId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(response.data.message);
      await fetchProducts();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to delete product."
      );
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        oldPrice:
          formData.oldPrice === ""
            ? undefined
            : Number(formData.oldPrice),
        stock: Number(formData.stock),
      };

      let response;

      if (editingId) {
        response = await axios.put(
          `http://localhost:5000/api/admin/products/${editingId}`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        response = await axios.post(
          "http://localhost:5000/api/admin/products",
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      toast.success(response.data.message);

      resetForm();
      await fetchProducts();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to save product."
      );
    }
  };

  return (
    <section className="section admin-products-page">
      <div className="container">
        <div className="admin-products-heading">
          <div>
            <h1 className="section-title">Manage Products</h1>
            <p className="section-subtitle">
              View and manage your VibeCart products.
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={fetchProducts}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="add-product-toolbar">
          <button
            className="primary-btn"
            onClick={handleOpenAddForm}
          >
            {showForm && !editingId ? (
              <X size={17} />
            ) : (
              <Plus size={17} />
            )}

            {showForm && !editingId
              ? "Close Form"
              : "Add New Product"}
          </button>
        </div>

        {showForm && (
          <form
            className="admin-product-form"
            onSubmit={handleSubmit}
          >
            <h2>
              {editingId ? "Edit Product" : "Add New Product"}
            </h2>

            <div className="admin-form-grid">
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />

              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Fashion">Fashion</option>
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Home & Living">Home & Living</option>
              </select>

              <input
                type="number"
                name="price"
                placeholder="Price"
                min="0.01"
                step="0.01"
                value={formData.price}
                onChange={handleInputChange}
                required
              />

              <input
                type="number"
                name="oldPrice"
                placeholder="Old Price (Optional)"
                min="0"
                step="0.01"
                value={formData.oldPrice}
                onChange={handleInputChange}
              />

              <input
                type="number"
                name="stock"
                placeholder="Stock Quantity"
                min="0"
                step="1"
                value={formData.stock}
                onChange={handleInputChange}
                required
              />

              <input
                type="text"
                name="badge"
                placeholder="Badge (Optional: New, Sale)"
                value={formData.badge}
                onChange={handleInputChange}
              />

              <input
                type="url"
                name="image"
                placeholder="Product Image URL"
                value={formData.image}
                onChange={handleInputChange}
                required
              />

              <textarea
                name="description"
                placeholder="Product Description"
                value={formData.description}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="admin-form-buttons">
              <button type="submit" className="primary-btn">
                {editingId ? "Update Product" : "Save Product"}
              </button>

              <button
                type="button"
                className="admin-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="admin-products-card">
          <div className="admin-products-card-heading">
            <Package size={22} />
            <h2>All Products ({products.length})</h2>
          </div>

          {loading ? (
            <p className="admin-products-message">
              Loading products...
            </p>
          ) : products.length === 0 ? (
            <p className="admin-products-message">
              No products found.
            </p>
          ) : (
            <div className="admin-products-table-wrapper">
              <table className="admin-products-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>
                        <div className="admin-product-info">
                          <img
                            src={product.image}
                            alt={product.name}
                          />
                          <span>{product.name}</span>
                        </div>
                      </td>

                      <td>{product.category}</td>
                      <td>₹{product.price}</td>
                      <td>{product.stock}</td>

                      <td>
                        <span
                          className={
                            product.isActive
                              ? "product-status active"
                              : "product-status inactive"
                          }
                        >
                          {product.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td>
                        <div className="admin-product-actions">
                          <button
                            className="admin-edit-btn"
                            onClick={() => handleEditProduct(product)}
                          >
                            <Pencil size={15} />
                            Edit
                          </button>
                                              
                          <button
                            className="admin-delete-btn"
                            onClick={() => handleDeleteProduct(product._id)}
                          >
                            <Trash2 size={15} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminProducts;
