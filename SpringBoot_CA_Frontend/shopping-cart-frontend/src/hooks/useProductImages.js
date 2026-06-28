import { useState, useEffect } from 'react';
import { getImage } from '../utils/imageUtils';

export const useProductImages = (products) => {
  const [productImages, setProductImages] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadProductImages = async () => {
      if (!products || products.length === 0) {
        if (isMounted) {
          setProductImages({});
          setLoading(false);
        }
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const imageMap = {};
        const loadPromises = [];

        products.forEach(product => {
          const loadPromise = (async () => {
            if (product.imageUrl) {
              try {
                const imageData = await getImage(product.imageUrl);
                if (isMounted) {
                  imageMap[product.productId] = imageData;
                }
              } catch (err) {
                console.error(`Failed to load image for product ${product.productId}:`, err);
                if (isMounted) {
                  imageMap[product.productId] = null;
                }
              }
            } else {
              if (isMounted) {
                imageMap[product.productId] = null;
              }
            }
          })();
          
          loadPromises.push(loadPromise);
        });

        await Promise.allSettled(loadPromises);

        if (isMounted) {
          setProductImages(imageMap);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    loadProductImages();

    return () => {
      isMounted = false;
    };
  }, [products]);

  return {
    productImages,
    loading,
    error
  };
};


export const getProductImageInfo = (productImages, product) => {
  if (!product) {
    return {
      url: null,
      hasImage: false,
      placeholderText: '?'
    };
  }

  const imageUrl = productImages[product.productId];
  const hasImage = !!imageUrl;
  
  let placeholderText = '?';
  if (product.productName && product.productName.length > 0) {
    placeholderText = product.productName.charAt(0).toUpperCase();
  }

  return {
    url: imageUrl,
    hasImage,
    placeholderText
  };
};