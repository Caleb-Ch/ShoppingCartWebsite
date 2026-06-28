import React, { useState, useEffect, useRef } from 'react';
import { productsApi } from '../api';
import { cartApi } from '../api';
import { userApi } from '../api';
import { useProductImage } from '../hooks/useProductImage';
import './ProductModal.css';

const ProductModal = ({ product, isOpen, onClose, onAddToCart }) => {
  const [productDetails, setProductDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [averageRating, setAverageRating] = useState(0);
  const [ratingCount, setRatingCount] = useState(0);
  const [ratingLoading, setRatingLoading] = useState(false);
  
  const { 
    imageUrl, 
    hasImage, 
    placeholderText, 
    loading: imageLoading 
  } = useProductImage(
    productDetails?.imageUrl || product?.imageUrl,
    productDetails?.productName || product?.productName
  );

  useEffect(() => {
    if (isOpen && product && product.productId) {
      console.log('Fetching details for product:', product.productId);
      fetchProductDetails(product.productId);
      fetchProductRating(product.productId);
      console.log('Product details fetched:', productDetails);
    }
  }, [isOpen, product?.productId]);

  useEffect(() => {
    if (!isOpen) {
      setProductDetails(null);
      setQuantity(1);
      setError('');
      setLoading(false);
      setAverageRating(0);
      setRatingCount(0);
    }
  }, [isOpen]);

  const fetchProductDetails = async (productId) => {
    setLoading(true);
    setError('');
    try {
      const details = await productsApi.getProductById(productId);
      setProductDetails(details);
    } catch (err) {
      console.error('Failed to fetch product details:', err);
      setError('Failed to fetch product details: ' + err.message);
      setProductDetails(product);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductRating = async (productId) => {
    setRatingLoading(true);
    try {
      const ratingData = await productsApi.getAverageRating(productId);
      setAverageRating(ratingData.averageRating || 0);
      setRatingCount(ratingData.ratingCount || 0);
    } catch (err) {
      console.error('Failed to fetch product rating:', err);
      // Don't show error for rating, just use default values
      setAverageRating(0);
      setRatingCount(0);
    } finally {
      setRatingLoading(false);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    const maxQuantity = productDetails?.stockQuantity || product?.stockQuantity || 1;
    
    if (value > 0 && value <= maxQuantity) {
      setQuantity(value);
    } else if (value > maxQuantity) {
      setQuantity(maxQuantity);
    }
  };

  const increaseQuantity = () => {
    const maxQuantity = productDetails?.stockQuantity || product?.stockQuantity || 1;
    if (quantity < maxQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = async () => {
    const displayProduct = productDetails || product;
    if (!displayProduct) return;

    const currentUser = userApi.getCurrentUser();
    if (!currentUser) {
      alert('Please log in first');
      return;
    }

    setAddingToCart(true);
    try {
      await cartApi.addToCart(
        currentUser.userId,
        displayProduct.productId,
        quantity
      );

      if (onAddToCart) {
        onAddToCart({
          ...displayProduct,
          quantity: quantity
        });
      }

      alert(`Successfully added ${displayProduct.productName} to the cart!`);
      onClose();
    } catch (error) {
      console.error('Failed to add to cart:', error);
      alert('Failed to add to cart: ' + error.message);
    } finally {
      setAddingToCart(false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const displayProduct = productDetails || product;
  const isOutOfStock = !displayProduct?.stockQuantity || displayProduct.stockQuantity === 0;
  const maxQuantity = displayProduct?.stockQuantity || 1;
  const productPrice = displayProduct?.price || 0;
  const subtotal = productPrice * quantity;

  // Render stars based on average rating
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(averageRating);
    const hasHalfStar = averageRating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<span key={i} className="star filled">★</span>);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<span key={i} className="star half">★</span>);
      } else {
        stars.push(<span key={i} className="star">★</span>);
      }
    }
    return stars;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content product-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{displayProduct?.productName || 'Product Details'}</h2>
          <button 
            className="close-btn" 
            onClick={onClose} 
            aria-label="Close"
            disabled={addingToCart}
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          {loading ? (
            <div className="modal-loading">
              <div className="loading-spinner"></div>
              <p>Loading product details...</p>
            </div>
          ) : error ? (
            <div className="modal-error">
              <div className="error-icon">⚠️</div>
              <p>{error}</p>
              <button 
                className="retry-btn" 
                onClick={() => fetchProductDetails(product.productId)}
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="product-modal-content">
              <div className="product-detail-image">
                {imageLoading ? (
                  <div className="image-loading">
                    <div className="loading-spinner-small"></div>
                    <span>Loading image...</span>
                  </div>
                ) : hasImage ? (
                  <img 
                    src={imageUrl} 
                    alt={displayProduct?.productName}
                    className="product-image-large"
                  />
                ) : (
                  <div className="image-placeholder large">
                    {placeholderText}
                  </div>
                )}
              </div>

              <div className="product-detail-info">
                <div className="product-info-section">
                  <h3 className="product-name-large">
                    {displayProduct?.productName || 'Unknown Product'}
                  </h3>
                  
                  {/* Rating Section */}
                  <div className="product-rating-section">
                    {ratingLoading ? (
                      <div className="rating-loading">
                        <div className="loading-spinner-small"></div>
                        <span>Loading ratings...</span>
                      </div>
                    ) : (
                      <>
                        <div className="rating-stars">
                          {renderStars()}
                          <span className="average-rating">
                            {averageRating > 0 ? averageRating.toFixed(1) : 'No ratings'}
                          </span>
                        </div>
                        {ratingCount > 0 && (
                          <div className="rating-count">
                            ({ratingCount} {ratingCount === 1 ? 'review' : 'reviews'})
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  
                  <div className="product-price-section">
                    <span className="product-price large">
                      ¥{productPrice.toFixed(2)}
                    </span>
                    <span className={`product-stock-status ${isOutOfStock ? 'out-of-stock' : 'in-stock'}`}>
                      {isOutOfStock ? 'Out of Stock' : 'In Stock'}
                    </span>
                  </div>

                  <div className="product-stock-info">  
                    <span className="stock-label">Stock:</span>
                    <span className="stock-quantity">
                      {displayProduct?.stockQuantity || 0} items
                    </span>
                  </div>

                  <div className="product-description-section">
                    <h4>Product Description</h4>
                    <p className="product-description-full">
                      {displayProduct?.description || 'No product description available'}
                    </p>
                  </div>
                </div>

                <div className="product-action-section">
                  {!isOutOfStock && (
                    <div className="quantity-selector">
                      <label htmlFor="quantity">Quantity:</label>
                      <div className="quantity-controls">
                        <button 
                          className="quantity-btn decrease"
                          onClick={decreaseQuantity}
                          disabled={quantity <= 1 || addingToCart}
                        >
                          -
                        </button>
                        <input
                          id="quantity"
                          type="number"
                          min="1"
                          max={maxQuantity}
                          value={quantity}
                          onChange={handleQuantityChange}
                          className="quantity-input"
                          disabled={addingToCart}
                        />
                        <button 
                          className="quantity-btn increase"
                          onClick={increaseQuantity}
                          disabled={quantity >= maxQuantity || addingToCart}
                        >
                          +
                        </button>
                      </div>
                      <span className="quantity-max">
                        Max {maxQuantity} items
                      </span>
                    </div>
                  )}

                  <div className="product-detail-actions">
                    <button 
                      className={`add-to-cart-btn large ${isOutOfStock ? 'disabled' : ''}`}
                      onClick={handleAddToCart}
                      disabled={isOutOfStock || addingToCart}
                    >
                      {addingToCart ? (
                        <>
                          <span className="loading-spinner-small"></span>
                          Adding...
                        </>
                      ) : (
                        isOutOfStock ? 'Out of Stock' : `Add to Cart (${quantity})`
                      )}
                    </button>
                    
                    {!isOutOfStock && (
                      <div className="total-price">
                        Subtotal: <span>¥{subtotal.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button 
            className="continue-shopping-btn" 
            onClick={onClose}
            disabled={addingToCart}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;