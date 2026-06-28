import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productsApi } from '../api';
import AdminAuth from '../components/AdminAuth';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAuth, setShowAuth] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const authStatus = sessionStorage.getItem('adminAuthenticated');
    console.log('AdminProducts - Auth status on mount:', authStatus);
    
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      loadProducts();
    } else {
      setShowAuth(true);
    }
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const productList = await productsApi.getAllProducts();
      setProducts(productList);
    } catch (err) {
      setError('Failed to load products: ' + err.message);
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setShowAuth(false);
    loadProducts();
  };

  const handleAuthCancel = () => {
    navigate('/');
  };

  const handleAddProduct = async (productData) => {
    try {
      const newProduct = await productsApi.addProduct(productData);
      setProducts(prev => [...prev, newProduct]);
      setShowForm(false);
      alert('Product added successfully!');
    } catch (err) {
      setError('Failed to add product: ' + err.message);
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      const updatedProduct = await productsApi.updateProduct(productData.productId, productData);
      setProducts(prev => prev.map(p => 
        p.productId === productData.productId ? updatedProduct : p
      ));
      setEditingProduct(null);
      setShowForm(false);
      alert('Product updated successfully!');
    } catch (err) {
      setError('Failed to update product: ' + err.message);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await productsApi.deleteProduct(productId);
      setProducts(prev => prev.filter(p => p.productId !== productId));
      alert('Product deleted successfully!');
    } catch (err) {
      setError('Failed to delete product: ' + err.message);
    }
  };

  const handleUpdateStock = async (productId, stockQuantity) => {
    try {
      const product = products.find(p => p.productId === productId);
      if (!product) return;

      const updatedProduct = await productsApi.updateProduct(productId, {
        ...product,
        stockQuantity: parseInt(stockQuantity)
      });
      
      setProducts(prev => prev.map(p => 
        p.productId === productId ? updatedProduct : p
      ));
      alert('Stock updated successfully!');
    } catch (err) {
      setError('Failed to update stock: ' + err.message);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setShowForm(false);
  };

  const handleLogout = () => {  
    setIsAuthenticated(false);
    navigate('/');
  };

  if (showAuth) {
    return <AdminAuth onAuthSuccess={handleAuthSuccess} onCancel={handleAuthCancel} />;
  }

  if (!isAuthenticated) {
    return (
      <div className="page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Verifying admin permissions...</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page">
        <h1>Product Management</h1>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page admin-products-page">
      <div className="page-header">
        <div>
          <h1>Product Management</h1>
        </div>
        <div className="admin-actions">
          <button 
            className="primary-btn"
            onClick={() => setShowForm(true)}
          >
            + Add New Product
          </button>
          <button 
            className="logout-btn"
            onClick={handleLogout}
          >
            Exit Admin Mode
          </button>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={loadProducts} className="retry-btn">Retry</button>
        </div>
      )}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
          onCancel={handleCancelEdit}
        />
      )}

      <ProductTable
        products={products}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
        onUpdateStock={handleUpdateStock}
      />
    </div>
  );
};

export default AdminProducts;