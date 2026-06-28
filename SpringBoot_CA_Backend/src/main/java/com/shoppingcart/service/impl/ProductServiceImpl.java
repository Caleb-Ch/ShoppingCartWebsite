package com.shoppingcart.service.impl;

import com.shoppingcart.entity.Product;
import com.shoppingcart.entity.User;
import com.shoppingcart.repository.OrderItemRepository;
import com.shoppingcart.repository.ProductRepository;
import com.shoppingcart.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
//author:Liu Ruinan,Huang Yichen,Chen Hongbing,Ye Zhian
//By dependency-injecting ProductRepository and OrderItemRepository, 
//this class implements CRUD management for products and rating statistics
@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private OrderItemRepository orderItemRepository;
    @Override
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @Override
    public Optional<Product> getProductById(Long productId) {
        if (productId == null) {
            throw new IllegalArgumentException("The product id can't be null!");
        }
        if (!productRepository.existsById(productId)) {
            throw new IllegalArgumentException("The product with id: " + productId + " does not exist!");
        }
        return productRepository.findById(productId);
    }

    @Override
    public Product addProduct(Product product) {
        return productRepository.save(product);
    }

    @Override
    public void deleteProduct(Long productId) {
        if (productId == null) {
            throw new IllegalArgumentException("The product id can't be null!");
        }
        if (!productRepository.existsById(productId)) {
            throw new IllegalArgumentException("The product with id: " + productId + " does not exist!");
        }
        productRepository.deleteById(productId);
    }

    @Override
    public Product updateProduct(Product product) {
        if (product == null || product.getProductId() == null) {
            throw new IllegalArgumentException("The product information is incomplete");
        }

        if (!productRepository.existsById(product.getProductId())) {
            throw new IllegalArgumentException("The product with id: " + product.getProductId() + " does not exist!");
        }
        return productRepository.save(product);
    }
    @Override
    public Double getAverageRating(Long productId) {
        Double averageRating = orderItemRepository.findAverageRatingByProductId(productId);
        return averageRating != null ? Math.round(averageRating * 10.0) / 10.0 : 0.0; 
    }
    @Override
    public Long getRatingCount(Long productId) {
        return orderItemRepository.countRatingsByProductId(productId);
    }
}
