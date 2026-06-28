import React, { useState } from 'react';
import { cartApi } from '../api';
import { userApi } from '../api';
import { useProductImage } from '../hooks/useProductImage';
import './ProductCard.css';

const ProductCard = ({ product, onViewDetails, ratingInfo }) => {
  const [addingToCart, setAddingToCart] = useState(false);
  const { imageUrl, hasImage, placeholderText, loading } = useProductImage(
    product.imageUrl,
    product.productName
  );
  const averageRating = ratingInfo?.averageRating || 0;
  const ratingCount = ratingInfo?.ratingCount || 0;

  const handleCardClick = (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
      return;
    }
    onViewDetails(product);
  }

  const handleAddToCart = async () => {
    const currentUser = userApi.getCurrentUser();
    if (!currentUser) {
      alert('Please log in first');
      return;
    }

    setAddingToCart(true);
    try {
      await cartApi.addToCart(
        currentUser.userId,
        product.productId,
        1
      );
      alert(`Successfully added ${product.productName} to the cart!`);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      alert('Failed to add to cart: ' + error.message);
    } finally {
      setAddingToCart(false);
    }
  };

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
    <div className="product-card" onClick={handleCardClick}>
      <div className="product-image">
        {hasImage ? (
          <img 
            src={imageUrl} 
            alt={product.productName}
            className="product-image"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div 
          className="image-placeholder"
          style={{ display: hasImage ? 'none' : 'flex' }}
        >
          {placeholderText}
        </div>
        
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.productName || 'Product Name'}</h3>
        <p className="product-description">
          {product.description || 'No description available'}
        </p>
        
        <div className="product-rating">
          <div className="rating-stars">
            {renderStars()}
            <span className="average-rating">
              {averageRating > 0 ? averageRating.toFixed(1) : 'No ratings'}
            </span>
          </div>
          
        </div>
        
        <div className="product-price">
          {product.price ? product.price.toFixed(2) : '0.00'}
        </div>
        <div className="product-stock">
          Stock: {product.stockQuantity || 0} items
        </div>
        <div className="product-actions">
          <button 
            className="view-details-btn"
            onClick={() => onViewDetails(product)}
          >
            View Details
          </button>
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={!product.stockQuantity || product.stockQuantity === 0 || addingToCart}
          >
            {addingToCart ? 'Adding...' : (
              (!product.stockQuantity || product.stockQuantity === 0) ? 'Out of Stock' : 'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;