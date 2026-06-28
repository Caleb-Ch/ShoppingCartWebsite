package com.shoppingcart.dto;

import java.time.LocalDateTime;
//author:Yan Bohao,Chen Jiale
//This is a Data Transfer Object (DTO) for creating orders,
//specifically used to encapsulate the core information
//required for "order creation" passed from the frontend to the backend. 
//It avoids exposing unnecessary fields by not using the Order entity class directly.
public class AddOrderDTO {
    private Long userId;
    private Double totalAmount;
    private String shippingAddress;
    private String phoneNumber;

    public AddOrderDTO(Long userId, Double totalAmount, String shippingAddress, String phoneNumber) {
        this.userId = userId;
        this.totalAmount = totalAmount;
        this.shippingAddress = shippingAddress;
        this.phoneNumber = phoneNumber;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public String getShippingAddress() {
        return shippingAddress;
    }

    public void setShippingAddress(String shippingAddress) {
        this.shippingAddress = shippingAddress;
    }
}
