package com.shoppingcart.service;

import com.shoppingcart.entity.Order;
import com.shoppingcart.entity.OrderItem;

import java.util.List;
//author:Liu Ruinan,Chen Hongbing,Ye Zhian
//It encapsulates business logic related to orders and order items, 
//such as querying, adding, and product rating.
public interface OrderService {
    Order getOrderById(Long orderId);
    List<OrderItem> getAllOrderItemsById(Long orderId);
    List<Order> getAllOrdersById(Long userId);
    Order addOrder(Order order);
    OrderItem addOrderItem(OrderItem orderItem);
    String rateProduct(Long orderItemId, Integer rate);
}
