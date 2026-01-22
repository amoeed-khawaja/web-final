import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = 'http://localhost:8080';

function App() {
  const [products, setProducts] = useState([]);
  const [productDetails, setProductDetails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Form states
  const [productForm, setProductForm] = useState({ name: '', description: '' });
  const [productDetailForm, setProductDetailForm] = useState({ 
    price: '', 
    description: '', 
    productId: '' 
  });

  // Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/product`);
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Error fetching products: ' + (err.response?.data?.message || err.message));
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all product details
  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/product_detail`);
      setProductDetails(response.data);
      setError(null);
    } catch (err) {
      setError('Error fetching product details: ' + (err.response?.data?.message || err.message));
      console.error('Error fetching product details:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new product
  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/product`, productForm);
      setProductForm({ name: '', description: '' });
      fetchProducts();
      setError(null);
      alert('Product added successfully!');
    } catch (err) {
      setError('Error adding product: ' + (err.response?.data?.message || err.message));
      console.error('Error adding product:', err);
    }
  };

  // Add new product detail
  const addProductDetail = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...productDetailForm,
        product: { id: parseInt(productDetailForm.productId) }
      };
      await axios.post(`${API_BASE_URL}/product_detail`, payload);
      setProductDetailForm({ price: '', description: '', productId: '' });
      fetchProductDetails();
      setError(null);
      alert('Product detail added successfully!');
    } catch (err) {
      setError('Error adding product detail: ' + (err.response?.data?.message || err.message));
      console.error('Error adding product detail:', err);
    }
  };

  // Delete product
  const deleteProduct = async (product) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API_BASE_URL}/product`, { data: product });
      fetchProducts();
      fetchProductDetails();
      setError(null);
      alert('Product deleted successfully!');
    } catch (err) {
      setError('Error deleting product: ' + (err.response?.data?.message || err.message));
      console.error('Error deleting product:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchProductDetails();
  }, []);

  return (
    <div className="App">
      <div className="container">
        <h1>Product Management System</h1>
        
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <div className="row">
          {/* Products Section */}
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h2>Products</h2>
                <button 
                  className="btn btn-sm btn-primary" 
                  onClick={fetchProducts}
                  disabled={loading}
                >
                  {loading ? 'Loading...' : 'Refresh'}
                </button>
              </div>
              <div className="card-body">
                <form onSubmit={addProduct} className="mb-4">
                  <h3>Add New Product</h3>
                  <div className="mb-3">
                    <label className="form-label">Name:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={productForm.description}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">Add Product</button>
                </form>

                <h3>Product List</h3>
                {products.length === 0 ? (
                  <p>No products found. Add a product to get started.</p>
                ) : (
                  <ul className="list-group">
                    {products.map((product) => (
                      <li key={product.id} className="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                          <strong>{product.name}</strong>
                          <br />
                          <small>{product.description}</small>
                        </div>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => deleteProduct(product)}
                        >
                          Delete
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h2>Product Details</h2>
                <button 
                  className="btn btn-sm btn-primary" 
                  onClick={fetchProductDetails}
                  disabled={loading}
                >
                  {loading ? 'Loading...' : 'Refresh'}
                </button>
              </div>
              <div className="card-body">
                <form onSubmit={addProductDetail} className="mb-4">
                  <h3>Add New Product Detail</h3>
                  <div className="mb-3">
                    <label className="form-label">Product ID:</label>
                    <input
                      type="number"
                      className="form-control"
                      value={productDetailForm.productId}
                      onChange={(e) => setProductDetailForm({ ...productDetailForm, productId: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Price:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={productDetailForm.price}
                      onChange={(e) => setProductDetailForm({ ...productDetailForm, price: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={productDetailForm.description}
                      onChange={(e) => setProductDetailForm({ ...productDetailForm, description: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">Add Product Detail</button>
                </form>

                <h3>Product Detail List</h3>
                {productDetails.length === 0 ? (
                  <p>No product details found. Add a product detail to get started.</p>
                ) : (
                  <ul className="list-group">
                    {productDetails.map((detail) => (
                      <li key={detail.id} className="list-group-item">
                        <strong>Price:</strong> {detail.price}
                        <br />
                        <strong>Description:</strong> {detail.description}
                        <br />
                        {detail.product && (
                          <small>
                            <strong>Product:</strong> {detail.product.name} (ID: {detail.product.id})
                          </small>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
