import React, { useState } from 'react';
import { useProductImages, getProductImageInfo } from '../hooks/useProductImages';

const ProductTable = ({ products, onEdit, onDelete, onUpdateStock }) => {
  const [editingStock, setEditingStock] = useState(null);
  const [stockValue, setStockValue] = useState('');
  const { productImages, loading: imagesLoading, error: imagesError } = useProductImages(products);

  const handleStartEditStock = (product) => {
    setEditingStock(product.productId);
    setStockValue(product.stockQuantity.toString());
  };

  const handleCancelEditStock = () => {
    setEditingStock(null);
    setStockValue('');
  };

  const handleSaveStock = async (productId) => {
    if (stockValue === '' || parseInt(stockValue) < 0) {
      alert('Please enter a valid stock quantity');
      return;
    }

    await onUpdateStock(productId, stockValue);
    setEditingStock(null);
    setStockValue('');
  };

  return (
    <div className="products-table-container">
      <div className="table-header">
        <h3>Product List ({products.length} products)</h3>
      </div>
      
      <table className="products-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Product Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => {
            const { url: imageUrl, hasImage, placeholderText } = getProductImageInfo(
              productImages, 
              product
            );

            return (
              <tr key={product.productId} className="product-row">
                <td className="product-image-cell">
                  {hasImage ? (
                    <img 
                      src={imageUrl} 
                      alt={product.productName}
                      className="product-thumbnail"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const placeholder = e.target.nextSibling;
                        if (placeholder) {
                          placeholder.style.display = 'flex';
                        }
                      }}
                    />
                  ) : (
                    <div className="thumbnail-placeholder">
                      {placeholderText}
                    </div>
                  )}
                </td>
                
                <td className="product-name-cell">
                  <strong>{product.productName}</strong>
                  <br />
                  <small>ID: {product.productId}</small>
                </td>
                
                <td className="product-description-cell">
                  {product.description || 'No description'}
                </td>
                
                <td className="product-price-cell">
                  <span className="price">¥{product.price?.toFixed(2) || '0.00'}</span>
                </td>
                
                <td className="product-stock-cell">
                  {editingStock === product.productId ? (
                    <div className="stock-edit">
                      <input
                        type="number"
                        value={stockValue}
                        onChange={(e) => setStockValue(e.target.value)}
                        min="0"
                        className="stock-input"
                      />
                      <div className="stock-edit-actions">
                        <button 
                          className="save-btn"
                          onClick={() => handleSaveStock(product.productId)}
                        >
                          Save
                        </button>
                        <button 
                          className="cancel-btn"
                          onClick={handleCancelEditStock}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="stock-display">
                      <span className={`stock-count ${product.stockQuantity === 0 ? 'out-of-stock' : ''}`}>
                        {product.stockQuantity || 0}
                      </span>
                      <button 
                        className="edit-stock-btn"
                        onClick={() => handleStartEditStock(product)}
                      >
                        Edit Stock
                      </button>
                    </div>
                  )}
                </td>
                
                <td className="product-actions-cell">
                  <div className="action-buttons">
                    <button 
                      className="edit-btn"
                      onClick={() => onEdit(product)}
                    >
                      Edit
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => onDelete(product.productId)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {products.length === 0 && (
        <div className="no-products">
          <div className="no-products-icon">📦</div>
          <h3>No Products</h3>
          <p>No products have been added yet. Click "Add New Product" to start managing.</p>
        </div>
      )}
    </div>
  );
};

export default ProductTable;