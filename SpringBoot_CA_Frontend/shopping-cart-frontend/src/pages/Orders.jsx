import React, { useState, useEffect } from 'react';
import { ordersApi } from '../api';
import { userApi } from '../api';
import { useProductImage } from '../hooks/useProductImage';
import ProductModal from '../components/ProductModal';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [orderItems, setOrderItems] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [ratingOrderItem, setRatingOrderItem] = useState(null);
  const [tempRating, setTempRating] = useState(0);
  const [isRating, setIsRating] = useState(false);

  
  useEffect(() => {
    const user = userApi.getCurrentUser();
    setCurrentUser(user);
  }, []);

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
    setIsProductModalOpen(false);
  };

  // Handle rating
  const handleRateProduct = async (orderItemId, rate) => {
    try {
      setIsRating(true);
      await ordersApi.rateOrderItem(orderItemId, rate);
      
      // Update local state
      setOrderItems(prev => {
        const newOrderItems = { ...prev };
        Object.keys(newOrderItems).forEach(orderId => {
          newOrderItems[orderId] = newOrderItems[orderId].map(item => 
            item.orderItemId === orderItemId 
              ? { ...item, rated: true, rate }
              : item
          );
        });
        return newOrderItems;
      });
      
      setRatingOrderItem(null);
      setTempRating(0);
    } catch (error) {
      console.error('Failed to rate product:', error);
      alert('Rating failed, please try again');
    } finally {
      setIsRating(false);
    }
  };

  // Start rating
  const startRating = (orderItem) => {
    setRatingOrderItem(orderItem.orderItemId);
    setTempRating(orderItem.rate || 0);
  };

  // Cancel rating
  const cancelRating = () => {
    setRatingOrderItem(null);
    setTempRating(0);
  };

  const loadOrders = async () => {
    if (!currentUser) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError('');
      const ordersData = await ordersApi.getUserOrders(currentUser.userId);
      setOrders(ordersData);
    } catch (err) {
      console.error('Failed to load orders:', err);
      setError('Failed to load orders: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadOrderItems = async (orderId) => {
    try {
      const items = await ordersApi.getOrderItems(orderId);
      setOrderItems(prev => ({
        ...prev,
        [orderId]: items
      }));
    } catch (err) {
      console.error('Failed to load order details:', err);
      setOrderItems(prev => ({
        ...prev,
        [orderId]: null
      }));
    }
  };

  const toggleOrderExpand = (orderId) => {
    if (expandedOrder === orderId) {
      setExpandedOrder(null);
    } else {
      setExpandedOrder(orderId);
      if (!orderItems[orderId]) {
        loadOrderItems(orderId);
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US');
  };

  const handleAddToCartFromModal = (product) => {
    alert(`Added ${product.productName} to cart`);
    closeProductModal();
  };

  useEffect(() => {
    if (currentUser) {
      loadOrders();
    } else {
      setLoading(false);
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="page">
        <h1>Order History</h1>
        <div className="error-message">Please log in first</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page">
        <h1>Order History</h1>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page orders-page">
      <h1>Order History</h1>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={loadOrders} className="retry-btn">Retry</button>
        </div>
      )}

      <div className="orders-container">
        {orders.length > 0 ? (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.orderId} className="order-card">
                <div 
                  className="order-header"
                  onClick={() => toggleOrderExpand(order.orderId)}
                >
                  <div className="order-info">
                    <div className="order-id">Order ID: #{order.orderId}</div>
                    <div className="order-date">
                      Order Date: {formatDate(order.orderDate)}
                    </div>
                    <div className="order-amount">
                      Total Amount: <span>¥{order.totalAmount?.toFixed(2) || '0.00'}</span>
                    </div>
                  </div>
                  <div className="order-expand">
                    {expandedOrder === order.orderId ? 'Collapse' : 'Expand'}
                  </div>
                </div>

                {expandedOrder === order.orderId && (
                  <div className="order-details">
                    <div className="order-contact-info">
                      {order.shippingAddress && (
                        <div className="shipping-address">
                          <strong>Shipping Address:</strong> {order.shippingAddress}
                        </div>
                      )}
                      {order.phoneNumber && (
                        <div className="phone-number">
                          <strong>Phone Number:</strong> {order.phoneNumber}
                        </div>
                      )}
                    </div>
                    
                    <div className="order-items">
                      <h4>Product List</h4>
                      {orderItems[order.orderId] ? (
                        orderItems[order.orderId].length > 0 ? (
                          orderItems[order.orderId].map(item => (
                            <OrderItemCard 
                              key={item.orderItemId} 
                              item={item} 
                              onCardClick={openProductModal}
                              onRate={startRating}
                              isRating={ratingOrderItem === item.orderItemId && isRating}
                              tempRating={ratingOrderItem === item.orderItemId ? tempRating : item.rate}
                              onTempRatingChange={setTempRating}
                              onConfirmRating={handleRateProduct}
                              onCancelRating={cancelRating}
                              isRatingMode={ratingOrderItem === item.orderItemId}
                            />
                          ))
                        ) : (
                          <div className="no-items">No product information available</div>
                        )
                      ) : (
                        <div className="loading-items">Loading...</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="no-orders">
            <div className="no-orders-icon">📦</div>
            <h3>No Orders</h3>
            <p>You have no order history yet</p>
            <a href="/products" className="continue-shopping-link">
              Continue Shopping
            </a>
          </div>
        )}
      </div>
      {selectedProduct && (
        <ProductModal 
          isOpen={isProductModalOpen}
          product={selectedProduct}
          onClose={closeProductModal}
          onAddToCart={handleAddToCartFromModal}
        />
      )}
    </div>
  );
};

const OrderItemCard = ({ 
  item, 
  onCardClick, 
  onRate,
  isRating,
  tempRating,
  onTempRatingChange,
  onConfirmRating,
  onCancelRating,
  isRatingMode
}) => {
  const { product, quantity, unitPrice, rated, rate } = item;
  const { 
    imageUrl, 
    hasImage, 
    placeholderText, 
    loading: imageLoading 
  } = useProductImage(
    product?.imageUrl,
    product?.productName
  );

  const handleCardClick = () => {
    if (onCardClick && !isRatingMode) {
      onCardClick(product);
    }
  };

  const handleRateClick = (e) => {
    e.stopPropagation();
    if (!rated && onRate) {
      onRate(item);
    }
  };

  const handleStarClick = (e, star) => {
    e.stopPropagation();
    if (onTempRatingChange) {
      onTempRatingChange(star);
    }
  };

  const handleConfirmRating = (e) => {
    e.stopPropagation();
    if (onConfirmRating && tempRating > 0) {
      onConfirmRating(item.orderItemId, tempRating);
    }
  };

  const handleCancelRating = (e) => {
    e.stopPropagation();
    if (onCancelRating) {
      onCancelRating();
    }
  };

  return (
    <div className={`order-item-card ${isRatingMode ? 'rating-mode' : ''}`} onClick={handleCardClick}>
      <div className="order-item-image">
        {hasImage ? (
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
        ) : (
          <div className="image-placeholder">
            {placeholderText}
          </div>
        )}
      </div>

      <div className="order-item-info">
        <h4 className="product-name">{product?.productName || 'Unknown Product'}</h4>
        <p className="product-description">
          {product?.description || 'No description available'}
        </p>
        <div className="order-item-details">
          <span className="quantity">Quantity: {quantity}</span>
          <span className="unit-price">Unit Price: ¥{unitPrice?.toFixed(2) || '0.00'}</span>
          <span className="subtotal">
            Subtotal: ¥{((unitPrice || 0) * quantity).toFixed(2)}
          </span>
        </div>

        {/* Rating section */}
        <div className="rating-section">
          {!isRatingMode ? (
            <div className="rating-display">
              {rated ? (
                <div className="rated-stars">
                  <span>Rating: </span>
                  {[1, 2, 3, 4, 5].map(star => (
                    <span 
                      key={star} 
                      className={`star ${star <= rate ? 'filled' : ''}`}
                    >
                      ★
                    </span>
                  ))}
                  <span className="rating-text">({rate} stars)</span>
                </div>
              ) : (
                <button 
                  className="rate-button"
                  onClick={handleRateClick}
                >
                  Rate this product
                </button>
              )}
            </div>
          ) : (
            <div className="rating-edit">
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map(star => (
                  <span 
                    key={star} 
                    className={`star ${star <= tempRating ? 'filled' : ''}`}
                    onClick={(e) => handleStarClick(e, star)}
                  >
                    ★
                  </span>
                ))}
              </div>
              <div className="rating-actions">
                <button 
                  className="confirm-rating"
                  onClick={handleConfirmRating}
                  disabled={isRating || tempRating === 0}
                >
                  {isRating ? 'Rating...' : 'Confirm'}
                </button>
                <button 
                  className="cancel-rating"
                  onClick={handleCancelRating}
                  disabled={isRating}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;