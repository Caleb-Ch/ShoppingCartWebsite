package com.shoppingcart.dto;
//author:Yan Bohao,Chen Jiale
//this class used to encapsulate the core parameters 
//required when the frontend sends a "add item to shopping cart" request to the backend.
public class CartItemRequestDTO {
    private Long userId;
    private Long productId;
    private Integer quantity;

    public CartItemRequestDTO() {}

    public CartItemRequestDTO(Long userId, Long productId, Integer quantity) {
        this.userId = userId;
        this.productId = productId;
        this.quantity = quantity;
    }

    // getters and setters
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}