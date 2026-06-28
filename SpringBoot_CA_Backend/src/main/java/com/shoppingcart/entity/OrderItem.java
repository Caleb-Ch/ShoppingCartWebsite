package com.shoppingcart.entity;

import javax.persistence.*;
//author:Chen Hongbing,Ye Zhian
//This is a JPA entity class for order items, 
//used to map the order_item table in the database. 
//It stores detailed information of "a single product in a single order"
@Entity
@Table(name = "order_item")
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderItemId;

    @ManyToOne
    @JoinColumn(name = "orderId", nullable = false)
    private Order order;

    @ManyToOne
    @JoinColumn(name = "productId", nullable = false)
    private Product product;

    private Integer quantity;

    private Double unitPrice;

    private Boolean rated;

    private Integer rate;

    public OrderItem() {
        this.rated = false;
        this.rate = 0;
    }
    public OrderItem(Order order, Product product, Integer quantity, Double unitPrice) {
        this.order = order;
        this.product = product;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
        this.rated = false;
        this.rate = 0;
    }

    public Long getOrderItemId() {
        return orderItemId;
    }

    public void setOrderItemId(Long orderItemId) {
        this.orderItemId = orderItemId;
    }

    public Order getOrder() {
        return order;
    }

    public void setOrder(Order order) {
        this.order = order;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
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

    public Boolean getRated() {
        return rated != null ? rated : false;
    }

    public void setRated(Boolean rated) {
        this.rated = rated != null ? rated : false;
    }

    public Integer getRate() {
        return rate != null ? rate : 0;
    }

    public void setRate(Integer rate) {
        this.rate = rate != null ? rate : 0;
    }
}