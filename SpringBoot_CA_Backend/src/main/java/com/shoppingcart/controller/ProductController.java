package com.shoppingcart.controller;

import com.shoppingcart.entity.Product;
import com.shoppingcart.service.ImageService;
import com.shoppingcart.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
//author:Liu Ruinan,Huang Yichen
//This class is a REST controller for the product module,
//responsible for handling frontend HTTP requests related to product CRUD operations, 
//image upload/update/retrieval, and rating statistics, 
//handling business logic by invoking ProductService and ImageService.
@RestController
@RequestMapping("/products")
public class ProductController {
    @Autowired
    private ProductService productService;

    @Autowired
    private ImageService imageService;

    @GetMapping
    @ResponseBody
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/{id}")
    @ResponseBody
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id).orElseThrow(() -> new RuntimeException("The product with id: " + id + " does not exist!"));
    }

    @PostMapping("/add")
    @ResponseBody
    public Product addProduct(@RequestBody Product product) {
        return productService.addProduct(product);
    }

    @PostMapping(value = "/upload", consumes = "multipart/form-data")
    public ResponseEntity<Map<String, Object>> uploadProductWithImage(
            @RequestParam("productName") String productName,
            @RequestParam("description") String description,
            @RequestParam("price") Double price,
            @RequestParam("stockQuantity") Integer stockQuantity,
            @RequestParam(value = "image", required = false) MultipartFile imageFile) {

        try {
            String imageBase64 = null;
            if (imageFile != null && !imageFile.isEmpty()) {
                imageBase64 = imageService.convertToBase64(imageFile);
            }

            Product product = new Product(productName, description, price, stockQuantity, imageBase64);
            Product savedProduct = productService.addProduct(product);

            Map<String, Object> response = new HashMap<>();
            response.put("product", savedProduct);
            response.put("message", "Product created successfully");
            response.put("hasImage", imageBase64 != null);

            return ResponseEntity.ok(response);

        } catch (IOException e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Image processing failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        } catch (IllegalArgumentException e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }


    @PostMapping("/{id}/image")
    public ResponseEntity<Map<String, String>> updateProductImage(
            @PathVariable Long id,
            @RequestParam("image") MultipartFile imageFile) {

        try {
            Product product = productService.getProductById(id)
                    .orElseThrow(() -> new RuntimeException("The product does not exist"));

            String imageBase64 = imageService.convertToBase64(imageFile);
            product.setImageUrl(imageBase64);
            productService.updateProduct(product);

            Map<String, String> response = new HashMap<>();
            response.put("message", "Image updated successfully");
            response.put("productId", id.toString());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", "Image update failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @GetMapping("/{id}/image")
    public ResponseEntity<Map<String, String>> getProductImage(@PathVariable Long id) {
        Product product = productService.getProductById(id)
                .orElseThrow(() -> new RuntimeException("The product does not exist"));

        Map<String, String> response = new HashMap<>();
        response.put("productId", id.toString());
        response.put("imageData", product.getImageUrl());
        response.put("hasImage", product.getImageUrl() != null ? "true" : "false");

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @ResponseBody
    public String deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return "Product deleted successfully";
    }

    @PutMapping("/{id}")
    @ResponseBody
    public Product updateProduct(@PathVariable Long id, @RequestBody Product product) {
        product.setProductId(id);
        return productService.updateProduct(product);
    }

    @GetMapping("/{id}/average-rating")
    public ResponseEntity<Map<String, Object>> getAverageRating(@PathVariable Long id) {
        try {
            Double averageRating = productService.getAverageRating(id);
            Long ratingCount = productService.getRatingCount(id);

            Map<String, Object> response = new HashMap<>();
            response.put("productId", id);
            response.put("averageRating", averageRating);
            response.put("ratingCount", ratingCount);
            response.put("hasRatings", ratingCount > 0);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to get average rating: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @GetMapping("/{id}/rating-count")
    public ResponseEntity<Map<String, Object>> getRatingCount(@PathVariable Long id) {
        try {
            Long ratingCount = productService.getRatingCount(id);

            Map<String, Object> response = new HashMap<>();
            response.put("productId", id);
            response.put("ratingCount", ratingCount);
            response.put("hasRatings", ratingCount > 0);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to get rating count: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
}