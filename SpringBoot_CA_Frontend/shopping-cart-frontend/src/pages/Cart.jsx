import React, { useState, useEffect } from 'react';
import { cartApi } from '../api';
import { userApi } from '../api';
import { ordersApi } from '../api';
import CartItemCard from '../components/CartItemCard';
import ProductModal from '../components/ProductModal';
import './Cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const user = userApi.getCurrentUser();
    setCurrentUser(user);
    if (user && user.address) {
      setShippingAddress(user.address);
    }
    if (user && user.phoneNumber) {
      setPhoneNumber(user.phoneNumber);
    }
  }, []);

  // Phone number validation function
  const validatePhoneNumber = (phone) => {
    const cleanPhone = phone.replace(/\D/g, '');
    
    const chinaRegex = /^1[3-9]\d{9}$/;
    const internationalRegex = /^\+\d{6,15}$/;
    
    if (!phone.trim()) {
      return { isValid: false, message: 'Phone number is required' };
    }
    
    if (chinaRegex.test(cleanPhone)) {
      return { isValid: true, message: '' };
    }
    
    if (internationalRegex.test(phone)) {
      return { isValid: true, message: '' };
    }
    
    return { 
      isValid: false, 
      message: 'Please enter a valid phone number (11-digit China number or international format)' 
    };
  };

  const handlePhoneNumberChange = (e) => {
    const value = e.target.value;
    setPhoneNumber(value);
    
    const validation = validatePhoneNumber(value);
    setPhoneError(validation.message);
  };

  const handleProductItemClick = (product) => {
    setSelectedProduct(product);
    console.log('Product clicked:', product);
    setIsProductModalOpen(true);
  };

  const handleCloseProductModal = () => {
    setIsProductModalOpen(false);
    setSelectedProduct(null);
  };

  const handleAddToCartFromModal = (product) => {
    alert(`Added ${product.productName} to cart`);
    handleCloseProductModal();
    loadCart();
  };

  const loadCart = async () => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');
      const items = await cartApi.getCartItems(currentUser.userId);
      setCartItems(items);
      const defaultSelected = new Set(items.map(item => item.cartItemId));
      setSelectedItems(defaultSelected);
    } catch (err) {
      console.error('Failed to load cart:', err);
      setError('Failed to load cart: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const getItemStockStatus = (item) => {
    const stockQuantity = item.product?.stockQuantity || 0;
    const isSufficient = item.quantity <= stockQuantity;
    
    return {
      isSufficient,
      stockQuantity,
      requiredQuantity: item.quantity
    };
  };

  const handleItemSelection = (cartItemId, isSelected) => {
    setSelectedItems(prev => {
      const newSelected = new Set(prev);
      if (isSelected) {
        newSelected.add(cartItemId);
      } else {
        newSelected.delete(cartItemId);
      }
      return newSelected;
    });
  };

  const handleSelectAll = (selectAll) => {
    if (selectAll) {
      const allItemIds = new Set(cartItems.map(item => item.cartItemId));
      setSelectedItems(allItemIds);
    } else {
      setSelectedItems(new Set());
    }
  };

  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    try {
      setError('');
      const updatedItem = await cartApi.updateCartItemQuantity(cartItemId, newQuantity);
      
      setCartItems(prev => 
        prev.map(item => 
          item.cartItemId === cartItemId 
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    } catch (err) {
      console.error('Failed to update quantity:', err);
      setError('Failed to update quantity: ' + err.message);
      loadCart();
    }
  };

  const handleRemoveItem = async (cartItemId) => {
    if (!window.confirm('Are you sure you want to remove this item from the cart?')) {
      return;
    }

    try {
      setError('');
      await cartApi.deleteCartItem(cartItemId);
      
      setCartItems(prev => 
        prev.filter(item => item.cartItemId !== cartItemId)
      );
      
      setSelectedItems(prev => {
        const newSelected = new Set(prev);
        newSelected.delete(cartItemId);
        return newSelected;
      });
    } catch (err) {
      console.error('Failed to remove item:', err);
      setError('Failed to remove item: ' + err.message);
      loadCart();
    }
  };

  const handleClearSelected = async () => {
    const selectedCount = selectedItems.size;
    if (selectedCount === 0) {
      alert('No items selected to remove');
      return;
    }

    if (!window.confirm(`Are you sure you want to remove ${selectedCount} selected item(s) from the cart?`)) {
      return;
    }

    try {
      setError('');
      for (const cartItemId of selectedItems) {
        await cartApi.deleteCartItem(cartItemId);
      }
      
      setCartItems(prev => prev.filter(item => !selectedItems.has(item.cartItemId)));
      setSelectedItems(new Set());
    } catch (err) {
      console.error('Failed to remove selected items:', err);
      setError('Failed to remove selected items: ' + err.message);
      loadCart();
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm('Are you sure you want to clear the entire cart?')) {
      return;
    }

    try {
      setError('');
      await cartApi.clearCart(currentUser.userId);
      setCartItems([]);
      setSelectedItems(new Set());
    } catch (err) {
      console.error('Failed to clear cart:', err);
      setError('Failed to clear cart: ' + err.message);
    }
  };

  const getSelectedItems = () => {
    return cartItems.filter(item => selectedItems.has(item.cartItemId));
  };

  const checkStockAvailability = () => {
    const selectedCartItems = getSelectedItems();
    const insufficientStockItems = [];
    
    for (const item of selectedCartItems) {
      const stockStatus = getItemStockStatus(item);
      
      if (!stockStatus.isSufficient) {
        insufficientStockItems.push({
          productName: item.product.productName,
          cartQuantity: stockStatus.requiredQuantity,
          stockQuantity: stockStatus.stockQuantity
        });
      }
    }
    
    if (insufficientStockItems.length > 0) {
      let message = 'The following items are out of stock:\n';
      insufficientStockItems.forEach((item, index) => {
        message += `${index + 1}. ${item.productName}: Requested quantity ${item.cartQuantity}, only ${item.stockQuantity} left in stock\n`;
      });
      message += '\nPlease adjust the quantity before checking out.';

      return {
        isAvailable: false,
        message: message,
        insufficientItems: insufficientStockItems
      };
    }
    
    return {
      isAvailable: true,
      message: '',
      insufficientItems: []
    };
  };

  const handleCheckout = async () => {
    const selectedCartItems = getSelectedItems();
    
    if (selectedCartItems.length === 0) {
      alert('Please select at least one item to checkout');
      return;
    }

    if (!shippingAddress.trim()) {
      alert('Please enter a shipping address');
      return;
    }

    const phoneValidation = validatePhoneNumber(phoneNumber);
    if (!phoneValidation.isValid) {
      setPhoneError(phoneValidation.message);
      alert(`Invalid phone number: ${phoneValidation.message}`);
      return;
    }

    const stockCheckResult = checkStockAvailability();
    if (!stockCheckResult.isAvailable) {
      alert(`Insufficient stock, unable to checkout:\n${stockCheckResult.message}`);
      return;
    }

    const itemCount = selectedCartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = selectedCartItems.reduce((sum, item) => {
      return sum + (item.product?.price || 0) * item.quantity;
    }, 0).toFixed(2);
    
    if (!window.confirm(`Are you sure you want to checkout ${itemCount} selected item(s) for ¥${totalAmount}?`)) {
      return;
    }

    setCheckoutLoading(true);
    try {
      setError('');

      const orderData = {
        userId: currentUser.userId,
        totalAmount: parseFloat(totalAmount),
        shippingAddress: shippingAddress,
        phoneNumber: phoneNumber
      };

      const newOrder = await ordersApi.createOrder(orderData);

      for (const item of selectedCartItems) {
        const orderItemData = {
          orderId: newOrder.orderId,
          productId: item.product.productId,
          quantity: item.quantity,
          unitPrice: item.product.price
        };
        await ordersApi.addOrderItem(orderItemData);
        
        await cartApi.deleteCartItem(item.cartItemId);
      }

      setCartItems(prev => prev.filter(item => !selectedItems.has(item.cartItemId)));
      setSelectedItems(new Set());
      
      alert(`Order created successfully! Order ID: #${newOrder.orderId}`);
      window.location.href = '/orders';
      
    } catch (err) {
      console.error('Checkout failed:', err);
      setError('Checkout failed: ' + err.message);

      loadCart();
    } finally {
      setCheckoutLoading(false);
    }
  };

  const getCartStats = () => {
    const selectedCartItems = getSelectedItems();
    const totalItems = selectedCartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = selectedCartItems.reduce((sum, item) => {
      return sum + (item.product?.price || 0) * item.quantity;
    }, 0);

    const stockIssues = selectedCartItems.filter(item => 
      !getItemStockStatus(item).isSufficient
    ).length;

    const hasStockIssues = stockIssues > 0;
    const stockCheckResult = checkStockAvailability();

    return {
      totalItems,
      totalAmount: totalAmount.toFixed(2),
      hasStockIssues,
      stockIssuesCount: stockIssues,
      insufficientItems: stockCheckResult.insufficientItems,
      selectedCount: selectedCartItems.length
    };
  };

  useEffect(() => {
    if (currentUser) {
      loadCart();
    } else {
      setLoading(false);
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="page">
        <h1>Shopping Cart</h1>
        <div className="error-message">Please log in first</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page">
        <h1>Shopping Cart</h1>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  const { totalItems, totalAmount, hasStockIssues, stockIssuesCount, insufficientItems, selectedCount } = getCartStats();
  const allSelected = selectedItems.size > 0 && selectedItems.size === cartItems.length;

  return (
    <div className="page cart-page">
      <h1>Shopping Cart</h1>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={loadCart} className="retry-btn">Retry</button>
        </div>
      )}

      <div className="cart-container">
        <div className="cart-header">
          <div className="cart-stats">
            <span className="stat-item">Total Items: {totalItems}</span>
            <span className="stat-item">Total Amount: ¥{totalAmount}</span>
            {hasStockIssues && (
              <span className="stat-item warning">
                ⚠️ {stockIssuesCount} items are out of stock
              </span>
            )}
            <span className="stat-item info">
              📦 {selectedCount} product(s) selected
            </span>
          </div>
          <div className="cart-actions">
            {cartItems.length > 0 && (
              <>
                <button 
                  className="clear-selected-btn"
                  onClick={handleClearSelected}
                  disabled={selectedItems.size === 0}
                >
                  Remove Selected
                </button>
                <button 
                  className="clear-cart-btn"
                  onClick={handleClearCart}
                >
                  Clear Cart
                </button>
              </>
            )}
          </div>
        </div>

        {hasStockIssues && (
          <div className="stock-alert">
            <div className="alert-header">
              <span className="alert-icon">⚠️</span>
              <strong>Stock Issues Warning</strong>
            </div>
            <div className="alert-content">
              <p>The following items are out of stock, please adjust the quantity before checking out:</p>
              <ul className="insufficient-items-list">
                {insufficientItems.map((item, index) => (
                  <li key={index}>
                    <strong>{item.productName}</strong>:
                    Purchased Quantity: {item.cartQuantity}, Stock Remaining: {item.stockQuantity}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="cart-content">
          {cartItems.length > 0 ? (
            <>
              <div className="select-all-section">
                <label className="select-all-checkbox">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                  <span className="checkmark"></span>
                  Select All ({cartItems.length} products)
                </label>
              </div>

              <div className="cart-items">
                {cartItems.map(item => (
                  <CartItemCard
                    key={item.cartItemId}
                    cartItem={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                    isSelected={selectedItems.has(item.cartItemId)}
                    onSelectionChange={(selected) => handleItemSelection(item.cartItemId, selected)}
                    onItemClick={handleProductItemClick}
                  />
                ))}
              </div>

              <div className="information-section">
                <h3>Shipping & Contact Information</h3>
                <div className="form-group">
                  <label htmlFor="shippingAddress">Shipping Address:</label>
                  <input
                    id="shippingAddress"
                    type="text"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Enter Shipping Address"
                    className="shipping-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phoneNumber">Phone Number:</label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    value={phoneNumber}
                    onChange={handlePhoneNumberChange}
                    placeholder="Enter Phone Number"
                    className={`phone-input ${phoneError ? 'error' : ''}`}
                  />
                  {phoneError && (
                    <div className="phone-error-message">
                      {phoneError}
                    </div>
                  )}
                  <div className="phone-format-hint">
                    Supported formats: 13812345678 (China) or +8613812345678 (International)
                  </div>
                </div>
              </div>

              <div className="cart-checkout">
                <div className="checkout-summary">
                  <div className="summary-row">
                    <span>Selected Items:</span>
                    <span>{totalItems} items</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total Amount:</span>
                    <span className="total-amount">¥{totalAmount}</span>
                  </div>
                </div>
                <div className="checkout-actions">
                  <a href="/products" className="continue-shopping-btn">
                    Continue Shopping
                  </a>
                  <button 
                    className={`checkout-btn ${hasStockIssues || selectedCount === 0 || phoneError ? 'disabled' : ''}`}
                    onClick={handleCheckout}
                    disabled={checkoutLoading || hasStockIssues || !!phoneError}
                  >
                    {checkoutLoading ? 'Processing...' : 
                     hasStockIssues ? 'Insufficient Stock' : 
                     phoneError ? 'Invalid Phone' :
                     selectedCount === 0 ? 'Select Items' : 
                     `Checkout (${selectedCount} items)`}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>The shopping cart is empty</h3>
              <p>Go add some products!</p>
              <a href="/products" className="continue-shopping-link">
                Continue Shopping
              </a>
            </div>
          )}
        </div>
      </div>
      {selectedProduct && (
        <ProductModal
          isOpen={isProductModalOpen}
          product={selectedProduct}
          onClose={handleCloseProductModal}
          onAddToCart={handleAddToCartFromModal}
        />
      )}
    </div>
  );
};

export default Cart;