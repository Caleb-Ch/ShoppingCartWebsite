package com.shoppingcart.service;

import com.shoppingcart.entity.Product;
import com.shoppingcart.entity.User;

import javax.sound.sampled.Port;
import java.util.List;
import java.util.Map;
import java.util.Optional;
//author:Liu Ruinan,Chen Hongbing,Ye Zhian
//It encapsulates business logic related to product management and rating statistics
public interface ProductService {
    List<Product> getAllProducts();
    Product addProduct(Product product);
    void deleteProduct(Long productId);
    Product updateProduct(Product product);
    Optional<Product> getProductById(Long productId);
    Double getAverageRating(Long productId);
    Long getRatingCount(Long productId);
}
