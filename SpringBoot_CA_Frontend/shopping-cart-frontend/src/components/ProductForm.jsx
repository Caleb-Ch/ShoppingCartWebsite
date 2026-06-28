import React, { useState, useEffect } from 'react';
import { saveImage, getImage, removeImage, compressImage } from '../utils/imageUtils';

const ProductForm = ({ product, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    productName: '',
    description: '',
    price: '',
    stockQuantity: '',
    imageUrl: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProductData = async () => {
      if (product) {
        setFormData({
          productName: product.productName || '',
          description: product.description || '',
          price: product.price || '',
          stockQuantity: product.stockQuantity || '',
          imageUrl: product.imageUrl || ''
        });
        
        if (product.imageUrl) {
          try {
            const imageData = await getImage(product.imageUrl);
            if (imageData) {
              setImagePreview(imageData);
            }
          } catch (error) {
            console.error('Failed to load image:', error);
          }
        }
      }
    };

    loadProductData();
  }, [product]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert('Image size cannot exceed 5MB');
        return;
      }

      setImageFile(file);

      try {
        const compressedDataUrl = await compressImage(file, 600, 0.6);
        setImagePreview(compressedDataUrl);
      } catch (err) {
        console.error('Image compression failed:', err);
        const reader = new FileReader();
        reader.onload = (e) => {
          setImagePreview(e.target.result);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.productName.trim()) {
      alert('Product name is required');
      return;
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      alert('Valid price is required');
      return;
    }
    if (!formData.stockQuantity || parseInt(formData.stockQuantity) < 0) {
      alert('Valid stock quantity is required');
      return;
    }

    setLoading(true);

    try {
      let imageUrl = formData.imageUrl;

      if (imageFile) {
        try {
          const productId = product ? product.productId : `temp_${Date.now()}`;
          imageUrl = await saveImage(imageFile, productId);
        } catch (storageError) {
          console.error('Failed to save image:', storageError);
          imageUrl = '';
          alert('Failed to save image. The product will be saved without an image.');
        }
      }

      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        stockQuantity: parseInt(formData.stockQuantity),
        imageUrl: imageUrl
      };

      if (product) {
        submitData.productId = product.productId;
      }

      await onSubmit(submitData);
    } catch (err) {
      alert('Operation failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClearImage = async () => {
    setImageFile(null);
    setImagePreview('');
    setFormData(prev => ({
      ...prev,
      imageUrl: ''
    }));
    
    if (product && product.imageUrl) {
      try {
        await removeImage(product.imageUrl);
      } catch (error) {
        console.error('Failed to remove image:', error);
      }
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content product-form-modal">
        <div className="modal-header">
          <h2>{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit} className="product-form">
            <div className="form-group">
              <label htmlFor="productName">Product Name *</label>
              <input
                type="text"
                id="productName"
                name="productName"
                value={formData.productName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Product Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                placeholder="Enter product description..."
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price">Price *</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  step="0.01"
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="stockQuantity">Stock Quantity *</label>
                <input
                  type="number"
                  id="stockQuantity"
                  name="stockQuantity"
                  value={formData.stockQuantity}
                  onChange={handleInputChange}
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="image">Product Image</label>
              
              {imagePreview && (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" />
                  <button 
                    type="button" 
                    className="clear-image-btn"
                    onClick={handleClearImage}
                  >
                    Remove Image
                  </button>
                </div>
              )}
              
              <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleImageChange}
              />
              <small className="file-hint">Supports JPG, PNG formats, maximum 5MB (will be compressed to ~600px width)</small>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="secondary-btn"
                onClick={onCancel}
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="primary-btn"
                disabled={loading}
              >
                {loading ? 'Processing...' : (product ? 'Update Product' : 'Add Product')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;