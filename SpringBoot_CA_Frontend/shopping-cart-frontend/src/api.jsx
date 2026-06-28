const API_BASE = 'http://localhost:8080';
const USERS_API_BASE = `${API_BASE}/users`;
const PRODUCTS_API_BASE = `${API_BASE}/products`;
const CART_API_BASE = `${API_BASE}/cart`
const ORDERS_API_BASE = `${API_BASE}/order`;

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `HTTP error! status: ${response.status}`);
  }
  
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  
  return response.text();
};

// ===== User-related API =====
export const userApi = {
  getCurrentUser: () => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },

  updateLocalUser: (updatedUser) => {
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
  },

  getAllUsers: async () => {
    try {
      const response = await fetch(USERS_API_BASE);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to retrieve user list:', error);
      throw error;
    }
  },

  getUserById: async (id) => {
    try {
      const response = await fetch(`${USERS_API_BASE}/${id}`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to retrieve user information: ', error);
      throw error;
    }
  },

  registerUser: async (userData) => {
    try {
      const response = await fetch(`${USERS_API_BASE}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  },

  loginUser: async (userName, password) => {
    try {
      const formData = new URLSearchParams();
      formData.append('userName', userName);
      formData.append('password', password);

      const response = await fetch(`${USERS_API_BASE}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData,
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  updateUser: async (id, userData) => {
    try {
      const response = await fetch(`${USERS_API_BASE}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to update user information:', error);
      throw error;
    }
  },

  updateUserPassword: async (id, password) => {
  try {
    const response = await fetch(`${USERS_API_BASE}/change-password/${id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain',
      },
      body: password,
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
    } catch (error) {
    console.error('Failed to change password:', error);
    throw error;
    }
  },

  deleteUser: async (id) => {
    try {
      const response = await fetch(`${USERS_API_BASE}/${id}`, {
        method: 'DELETE',
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to delete user:', error);
      throw error;
    }
  },

  checkUsernameExists: async (userName) => {
    try {
      const response = await fetch(`${USERS_API_BASE}/check-username?userName=${encodeURIComponent(userName)}`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to check username:', error);
      throw error;
    }
  },

  checkEmailExists: async (email) => {
    try {
      const response = await fetch(`${USERS_API_BASE}/check-email?email=${encodeURIComponent(email)}`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to check email:', error);
      throw error;
    }
  },

  checkUsernameAvailable: async (userName, currentUserId) => {
    try {
      const exists = await userApi.checkUsernameExists(userName);

      if (exists) {
        const currentUser = userApi.getCurrentUser();
        return currentUser && currentUser.userId === currentUserId;
      }
      return true;
    } catch (error) {
      console.error('Failed to check username:', error);
      throw error;
    }
  },

  checkEmailAvailable: async (email, currentUserId) => {
    try {
      const exists = await userApi.checkEmailExists(email);

      if (exists) {
        const currentUser = userApi.getCurrentUser();
        return currentUser && currentUser.userId === currentUserId;
      }
      return true;
    } catch (error) {
      console.error('Failed to check email:', error);
      throw error;
    }
  }
};

// ===== Product-related API =====
export const productsApi = {
  getAllProducts: async () => {
    try {
      const response = await fetch(PRODUCTS_API_BASE);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to get product list:', error);
      throw error;
    }
  },

  getProductById: async (id) => {
    try {
      const response = await fetch(`${PRODUCTS_API_BASE}/${id}`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to get product details:', error);
      throw error;
    }
  },

  addProduct: async (product) => {
    try {
      const response = await fetch(`${PRODUCTS_API_BASE}/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to add product:', error);
      throw error;
    }
  },

  updateProduct: async (id, product) => {
    try {
      const response = await fetch(`${PRODUCTS_API_BASE}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to update product:', error);
      throw error;
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await fetch(`${PRODUCTS_API_BASE}/${id}`, {
        method: 'DELETE',
      });
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to delete product:', error);
      throw error;
    }
  },

  getAverageRating: async (productId) => {
    try {
      const response = await fetch(`${PRODUCTS_API_BASE}/${productId}/average-rating`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to get average rating:', error);
      throw error;
    }
  },

  getRatingCount: async (productId) => {
    try {
      const response = await fetch(`${PRODUCTS_API_BASE}/${productId}/rating-count`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to get rating count:', error);
      throw error;
    }
  },

  getProductWithRatings: async (productId) => {
    try {
      const response = await fetch(`${PRODUCTS_API_BASE}/${productId}/with-ratings`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Failed to get product with ratings:', error);
      throw error;
    }
  }
};

// ===== Cart-related API =====
export const cartApi = {
  getCartItems: async (userId) => {

    try {
      const response = await fetch(`${CART_API_BASE}/${userId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Failed to get cart items:', error);
      throw error;
    }
  },

  addToCart: async (userId, productId, quantity) => {
    try {
      const existingItem = await cartApi.findCartItem(userId, productId); 
      if (existingItem) {
        return await cartApi.updateCartItemQuantity(existingItem.cartItemId, existingItem.quantity + quantity);
      }
      const cartItemRequest = {
        userId: userId,
        productId: productId,
        quantity: quantity
      };

      const response = await fetch(`${CART_API_BASE}/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cartItemRequest),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to add product to cart:', error);
      throw error;
    }
  },

  updateCartItemQuantity: async (cartItemId, quantity) => {
    try {
      const updateDTO = {
        cartItemId: cartItemId,
        quantity: quantity
      };

      const response = await fetch(`${CART_API_BASE}/updateQuantity`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateDTO),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to update cart item quantity:', error);
      throw error;
    }
  },

  deleteCartItem: async (cartItemId) => {
    try {
      const response = await fetch(`${CART_API_BASE}/delete/${cartItemId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.text();
    } catch (error) {
      console.error('Failed to delete cart item:', error);
      throw error;
    }
  },
  
  clearCart: async (userId) => {
    try {
      const response = await fetch(`${CART_API_BASE}/deleteAll/${userId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.text();
    } catch (error) {
      console.error('Failed to clear cart:', error);
      throw error;
    }
  },

  findCartItem: async (userId, productId) => {
    try {
      const response = await fetch(`${CART_API_BASE}/find/${userId}/${productId}`);
      
      if (response.status === 404 || response.status === 204) {
        return null;
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const text = await response.text();
      if (!text) {
        return null;
      }
      return JSON.parse(text);
    } catch (error) {
      console.error('Failed to find cart item:', error);
      if (error instanceof SyntaxError) {
        return null;
      }
      throw error;
    }
  }

};

// ===== Orders API =====
export const ordersApi = {
  getUserOrders: async (userId) => {
    try {
      const response = await fetch(`${ORDERS_API_BASE}/getOrder/${userId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Failed to get user orders:', error);
      throw error;
    }
  },

  getOrderItems: async (orderId) => {
    try {
      const response = await fetch(`${ORDERS_API_BASE}/getOrderItem/${orderId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Failed to get order details:', error);
      throw error;
    }
  },

  createOrder: async (orderData) => {
    try {
      const response = await fetch(`${ORDERS_API_BASE}/addOrder`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Failed to create order:', error);
      throw error;
    }
  },

  addOrderItem: async (orderItemData) => {
    try {
      const response = await fetch(`${ORDERS_API_BASE}/addOrderItem`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderItemData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Failed to add order:', error);
      throw error;
    }
  },

  rateOrderItem: async (orderItemId, rate) => {
    try {
      const response = await fetch(`${ORDERS_API_BASE}/rateItem/${orderItemId}/${rate}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.text();
    } catch (error) {
      console.error('Failed to rate product:', error);
      throw error;
    }
  }
};
// ===== Export all APIs =====
export default {
  userApi,
  productsApi,
  cartApi,
  ordersApi
};