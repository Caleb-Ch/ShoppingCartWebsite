import { useState, useEffect } from 'react';
import { getImage } from '../utils/imageUtils';


export const useProductImage = (imageUrl, productName) => {
  const [imageData, setImageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadImage = async () => {
      if (!imageUrl) {
        if (isMounted) {
          setImageData(null);
          setLoading(false);
        }
        return;
      }

      try {
        setLoading(true);
        setError(null);
        
        const data = await getImage(imageUrl);
        
        if (isMounted) {
          setImageData(data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
          setImageData(null);
          setLoading(false);
        }
      }
    };

    loadImage();

    return () => {
      isMounted = false;
    };
  }, [imageUrl]);

  const placeholderText = productName && productName.length > 0 
    ? productName.charAt(0).toUpperCase() 
    : '?';

  return {
    imageUrl: imageData,
    hasImage: !!imageData,
    placeholderText,
    loading,
    error
  };
};