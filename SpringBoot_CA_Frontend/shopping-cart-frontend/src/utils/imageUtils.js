export const saveImage = async (file, productId) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        resolve(e.target.result);
      } catch (error) {
        reject(new Error('Failed to process image: ' + error.message));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
};

export const getImage = async (imageUrl) => {
  if (imageUrl && imageUrl.startsWith('data:image/')) {
    return imageUrl;
  }
  
  if (imageUrl && !isNaN(imageUrl)) {
    try {
      const response = await fetch(`http://localhost:8080/products/${imageUrl}/image`);
      const data = await response.json();
      return data.imageData;
    } catch (error) {
      console.error('Failed to fetch image from backend:', error);
      return null;
    }
  }
  
  return imageUrl;
};

export const removeImage = async (productId) => {
  try {
    const response = await fetch(`http://localhost:8080/products/${productId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ imageUrl: null })
    });
    
    if (!response.ok) {
      throw new Error('Failed to remove image from backend');
    }
  } catch (error) {
    throw new Error('Failed to remove image: ' + error.message);
  }
};

export const uploadImageToBackend = async (file, productId) => {
  const formData = new FormData();
  formData.append('image', file);

  try {
    const response = await fetch(`http://localhost:8080/products/${productId}/image`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    throw new Error('Failed to upload image to backend: ' + error.message);
  }
};

export const compressImage = (file, maxWidth = 800, quality = 0.7) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            const compressedReader = new FileReader();
            compressedReader.onload = (e) => resolve(e.target.result);
            compressedReader.onerror = reject;
            compressedReader.readAsDataURL(blob);
          },
          'image/jpeg',
          quality
        );
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const saveImageToIndexedDB = async (file, productId) => {
  console.warn('IndexedDB storage is deprecated, using backend storage instead');
  return await saveImage(file, productId);
};

export const getImageFromIndexedDB = async (productId) => {
  console.warn('IndexedDB storage is deprecated, using backend storage instead');
  return await getImage(productId);
};