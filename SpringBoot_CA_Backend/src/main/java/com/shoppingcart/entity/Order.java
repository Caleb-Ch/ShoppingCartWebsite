package com.shoppingcart.entity;

import javax.persistence.*;
import java.time.LocalDateTime;
//author:Chen Hongbing,Ye Zhian
//this class is to map the database's order table, 
//structure key order information such as "user affiliation, time, amount, and address"
@Entity
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderId;

    @ManyToOne
    @JoinColumn(name = "userId", nullable = false)
    private User user;

    @Column(nullable = false)
    private LocalDateTime orderDate;

    private Double totalAmount;

    private String shippingAddress;

    private String phoneNumber;

    // Constructors
    public Order() {}

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public Order(User user, LocalDateTime orderDate, Double totalAmount, String shippingAddress, String phoneNumber) {
        this.user = user;
        this.orderDate = orderDate;
        this.totalAmount = totalAmount;
        this.shippingAddress = shippingAddress;
        this.phoneNumber = phoneNumber;
    }

    // Getters and Setters
    public Long getOrderId() { return orderId; }
    public void setOrderId(Long order_id) { this.orderId = order_id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public LocalDateTime getOrderDate() { return orderDate; }
    public void setOrderDate(LocalDateTime order_date) { this.orderDate = order_date; }

    public Double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(Double total_amount) { this.totalAmount = total_amount; }

    public String getShippingAddress() { return shippingAddress; }
    public void setShippingAddress(String shipping_address) { this.shippingAddress = shipping_address; }
}