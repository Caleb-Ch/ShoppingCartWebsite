package com.shoppingcart.entity;

import javax.persistence.*;
//author:Chen Hongbing,Ye Zhian
//This is a JPA entity class for products, used to map the product table in the database. 
//It stores core product information (such as name, price, stock, images, etc.)
@Entity
@Table(name = "product")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long productId;

    @Column(nullable = false)
    private String productName;

    private String description;

    @Column(nullable = false)
    private Double price;

    private Integer stockQuantity;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String imageUrl;

    public Product() {}

    public Product(String productName, String description, Double price, Integer stockQuantity, String imageUrl) {
        this.productName = productName;
        this.description = description;
        this.price = price;
        this.stockQuantity = stockQuantity;
        this.imageUrl = imageUrl;
    }

    public Long getProductId() { return productId; }
    public void setProductId(Long product_id) { this.productId = product_id; }

    public String getProductName() { return productName; }
    public void setProductName(String product_name) { this.productName = product_name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Integer getStockQuantity() { return stockQuantity; }
    public void setStockQuantity(Integer stock_quantity) { this.stockQuantity = stock_quantity; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String image_url) { this.imageUrl = image_url; }
}