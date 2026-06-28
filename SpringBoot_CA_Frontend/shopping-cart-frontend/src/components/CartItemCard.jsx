import React from 'react';
import { useProductImage } from '../hooks/useProductImage';
import './CartItemCard.css';

const CartItemCard = ({ cartItem, onUpdateQuantity, onRemove, isSelected, onSelectionChange, onItemClick }) => {
  const { product, quantity, cartItemId } = cartItem;
  
  const { 
    imageUrl, 
    hasImage, 
    placeholderText, 
    loading: imageLoading 
  } = useProductImage(
    product?.imageUrl,
    product?.productName
  );

  const isStockSufficient = product?.stockQuantity && quantity <= product.stockQuantity;
  const stockQuantity = product?.stockQuantity || 0;

  const subtotal = product?.price ? (product.price * quantity).toFixed(2) : '0.00';

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0) {
      onUpdateQuantity(cartItemId, newQuantity);
    }
  };

  const handleRemove = () => {
    onRemove(cartItemId);
  };

  const handleInputQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 1;
        
    if (value > 0 && value <= stockQuantity) {
      handleQuantityChange(value);
    } else if (value > stockQuantity) {
      handleQuantityChange(stockQuantity);
    }
  };

  const handleItemClick = (e) => {
    const isClickable = 
      e.target.tagName === 'BUTTON' ||
      e.target.tagName === 'INPUT' || 
      e.target.closest('button') || 
      e.target.closest('input') ||
      e.target.closest('.quantity-controls');
    if (!isClickable && onItemClick && product) {
      onItemClick(product);
    }
  };

  return (
    <div className={`cart-item-card ${!isStockSufficient ? 'low-stock' : ''}`}
      onClick={handleItemClick}
    >
      <div className="item-selection">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => onSelectionChange && onSelectionChange(e.target.checked)}
          className="item-checkbox"
        />
      </div>
      
      <div className="cart-item-image">
        {imageLoading ? (
          <div className="image-loading">
            <div className="loading-spinner-small"></div>
          </div>
        ) : hasImage ? (
          <img 
            src={imageUrl} 
            alt={product?.productName}
            className="product-image"
            onError={(e) => {
              e.target.style.display = 'none';
              const placeholder = e.target.nextSibling;
              if (placeholder) {
                placeholder.style.display = 'flex';
              }
            }}
            
          />
        ) : null}
        <div 
          className="image-placeholder"
          style={{ display: (hasImage && !imageLoading) ? 'none' : 'flex' }}
        >
          {placeholderText}
        </div>
      </div>

      <div className="cart-item-info">
        <h3 className="product-name">{product?.productName || 'Unknown Product'}</h3>
        <p className="product-description">
          {product?.description || 'No Description Available'}
        </p>
        <div className="product-price">
          {product?.price ? product.price.toFixed(2) : '0.00'}
        </div>
        <div className={`product-stock ${!isStockSufficient ? 'insufficient' : ''}`}>
          Stock: {stockQuantity} items
          {!isStockSufficient && (
            <span className="stock-warning"> (Insufficient Stock!)</span>
          )}
        </div>
      </div>

      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button 
            className="quantity-btn decrease"
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
          >
            -
          </button>
          <input
            id="quantity"
            type="number"
            min="1"
            max={stockQuantity}
            value={quantity}
            onChange={handleInputQuantityChange}
            className="quantity-input"
          />
          <button 
            className="quantity-btn increase"
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= stockQuantity}
          >
            +
          </button>
        </div>

        <div className="subtotal">
          Subtotal: <span>¥{subtotal}</span>
        </div>

        <button 
          className="remove-btn"
          onClick={handleRemove}
        >
          Remove
        </button>
      </div>

      {!isStockSufficient && (
        <div className="stock-alert-badge">
          Insufficient Stock
        </div>
      )}
    </div>
  );
};

export default CartItemCard;