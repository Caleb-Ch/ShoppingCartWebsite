import React, { useState, useEffect } from 'react';
import { userApi, productsApi } from '../api';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterInStock, setFilterInStock] = useState(false);
  const [productRatings, setProductRatings] = useState({});

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const productList = await productsApi.getAllProducts();
      setProducts(productList);
      await loadAllProductRatings(productList);
    } catch (err) {
      setError('Failed to load products: ' + err.message);
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadAllProductRatings = async (productList) => {
    const ratings = {};
    const ratingPromises = productList.map(async (product) => {
      try {
        const ratingData = await productsApi.getAverageRating(product.productId);
        ratings[product.productId] = {
          averageRating: ratingData.averageRating || 0,
          ratingCount: ratingData.ratingCount || 0
        };
      } catch (err) {
        console.error(`Failed to load rating for product ${product.productId}:`, err);
        ratings[product.productId] = {
          averageRating: 0,
          ratingCount: 0
        };
      }
    });

    await Promise.all(ratingPromises);
    setProductRatings(ratings);
  };

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    console.log('Viewing product details:', product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleAddToCart = (product) => {
    alert(`Added ${product.productName} to cart`);
    handleCloseModal();
  };

  const getProductRating = (productId) => {
    return productRatings[productId] || { averageRating: 0, ratingCount: 0 };
  };

  const filteredAndSortedProducts = products
    .filter(product => {
      const matchesSearch = 
        product.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStock = !filterInStock || (product.stockQuantity && product.stockQuantity > 0);
      
      return matchesSearch && matchesStock;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return (a.price || 0) - (b.price || 0);
        case 'price-high':
          return (b.price || 0) - (a.price || 0);
        case 'stock':
          return (b.stockQuantity || 0) - (a.stockQuantity || 0);
        case 'rating-high':
          return getProductRating(b.productId).averageRating - getProductRating(a.productId).averageRating;
        case 'rating-count':
          return getProductRating(b.productId).ratingCount - getProductRating(a.productId).ratingCount;
        case 'name':
        default:
          return (a.productName || '').localeCompare(b.productName || '');
      }
    });

  const getProductStats = () => {
    const totalProducts = products.length;
    const inStockProducts = products.filter(p => p.stockQuantity && p.stockQuantity > 0).length;
    const outOfStockProducts = totalProducts - inStockProducts;
    const ratedProducts = Object.values(productRatings).filter(rating => rating.ratingCount > 0).length;
    const averageRatingAll = Object.values(productRatings).reduce((sum, rating) => sum + rating.averageRating, 0) / 
                            (Object.values(productRatings).length || 1);
    
    return { 
      totalProducts, 
      inStockProducts, 
      outOfStockProducts,
      ratedProducts,
      averageRatingAll: averageRatingAll.toFixed(1)
    };
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const { 
    totalProducts, 
    inStockProducts, 
    outOfStockProducts,
    ratedProducts,
    averageRatingAll
  } = getProductStats();

  if (loading) {
    return (
      <div className="products-page">
        <div className="page-header">
          <h1>Product Browsing</h1>
        </div>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>Product Browsing</h1>
        <div className="product-stats">
          <span className="stat-item">Total: {totalProducts} products</span>
          <span className="stat-item">In Stock: {inStockProducts} items</span>
          <span className="stat-item">Out of Stock: {outOfStockProducts} items</span>
          <span className="stat-item">Rated Products: {ratedProducts}</span>
        </div>
      </div>

      <div className="products-controls">
        <div className="control-group">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button 
                className="clear-search"
                onClick={() => setSearchTerm('')}
              >
                ×
              </button>
            )}
          </div>
        </div>

        <div className="control-group">
          <div className="filter-options">
            <label className="filter-checkbox">
              <input
                type="checkbox"
                checked={filterInStock}
                onChange={(e) => setFilterInStock(e.target.checked)}
              />
              Only show in-stock products
            </label>
          </div>
        </div>

        <div className="control-group">
          <div className="sort-options">
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="stock">Sort by Stock</option>
              <option value="rating-high">Rating: High to Low</option>
              <option value="rating-count">Most Reviews</option>
            </select>
          </div>
        </div>

        <div className="control-group">
          <button onClick={loadProducts} className="refresh-btn">
            🔄 Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <div className="error-content">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
            <button onClick={loadProducts} className="retry-btn">Retry</button>
          </div>
        </div>
      )}

      {searchTerm && (
        <div className="search-results-info">
          Found {filteredAndSortedProducts.length} matching products for "{searchTerm}"
        </div>
      )}

      <div className="products-container">
        {filteredAndSortedProducts.length > 0 ? (
          <div className="products-grid">
            {filteredAndSortedProducts.map(product => (
              <ProductCard
                key={product.productId}
                product={product}
                onViewDetails={handleViewDetails}
                ratingInfo={getProductRating(product.productId)}
              />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <div className="no-products-icon">📦</div>
            <h3>No Products Found</h3>
            <p>
              {searchTerm 
                ? `No products found matching "${searchTerm}". Please try different keywords.`
                : filterInStock
                  ? 'No products are currently in stock.'
                  : 'No products available.'
              }
            </p>
            {(searchTerm || filterInStock) && (
              <button 
                className="clear-filters-btn"
                onClick={() => {
                  setSearchTerm('');
                  setFilterInStock(false);
                }}
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};

export default Products;