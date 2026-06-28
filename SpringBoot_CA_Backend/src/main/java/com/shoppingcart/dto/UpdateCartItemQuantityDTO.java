package com.shoppingcart.dto;
//author:Yan Bohao,Chen Jiale
//this class used to encapsulate the core parameters required
//when the frontend sends a "modify product quantity in the shopping cart" request to the backend. 
public class UpdateCartItemQuantityDTO {
    private Long cartItemId;
    private Integer quantity;

    public UpdateCartItemQuantityDTO() {}

    public UpdateCartItemQuantityDTO(Long cartItemId, Integer quantity) {
        this.cartItemId = cartItemId;
        this.quantity = quantity;
    }

    public Long getCartItemId() { return cartItemId; }
    public void setCartItemId(Long cartItemId) { this.cartItemId = cartItemId; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}