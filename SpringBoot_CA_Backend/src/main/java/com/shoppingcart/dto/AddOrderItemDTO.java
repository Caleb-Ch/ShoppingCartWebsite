package com.shoppingcart.dto;
//author:Yan Bohao,Chen Jiale
//this class used to encapsulate the core information required for "adding an order item" 
//passed from the frontend to the backend. It specifically serves the order item creation scenario.
public class AddOrderItemDTO {
    private Long orderId;
    private Long productId;
    private Integer quantity;
    private Double unitPrice;
    public AddOrderItemDTO(Long orderId, Long productId, Integer quantity, Double unitPrice) {
        this.orderId = orderId;
        this.productId = productId;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(Double unitPrice) {
        this.unitPrice = unitPrice;
    }
}
