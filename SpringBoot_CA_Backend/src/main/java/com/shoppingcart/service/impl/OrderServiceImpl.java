package com.shoppingcart.service.impl;

import com.shoppingcart.entity.Order;
import com.shoppingcart.entity.OrderItem;
import com.shoppingcart.repository.OrderItemRepository;
import com.shoppingcart.repository.OrderRepository;
import com.shoppingcart.repository.UserRepository;
import com.shoppingcart.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
//author:Liu Ruinan,Huang Yichen,Chen Jiale,Yan Bohao
//By dependency-injecting order-related data access interfaces, 
//this class implements core business logic for order query, creation, order item management, and product rating.
@Service
@Transactional
public class OrderServiceImpl implements OrderService {
    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public List<OrderItem> getAllOrderItemsById(Long orderId) {
        if (orderId == null) throw new IllegalArgumentException("The order id can't be null!");
        if (!orderRepository.existsById(orderId)) throw new IllegalArgumentException("The order with id: " + orderId + " does not exist!");
        return orderItemRepository.findByOrder_OrderId(orderId);
    }

    @Override
    public List<Order> getAllOrdersById(Long userId) {
        if (userId == null) throw new IllegalArgumentException("The user id can't be null!");
        if (!userRepository.existsById(userId)) throw new IllegalArgumentException("The user with id: " + userId + " does not exist!");
        return orderRepository.findByUser_UserId(userId);
    }

    @Override
    public Order getOrderById(Long orderId) {
        if (orderId == null) throw new IllegalArgumentException("The order id can't be null!");
        if (!orderRepository.existsById(orderId)) throw new IllegalArgumentException("The order with id: " + orderId + " does not exist!");
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("The order with id: " + orderId + " does not exist!"));
    }

    @Override
    public Order addOrder(Order order) {
        if (order == null) throw new IllegalArgumentException("The order can't be null!");
        return orderRepository.save(order);
    }

    @Override
    public OrderItem addOrderItem(OrderItem orderItem) {
        if (orderItem == null) throw new IllegalArgumentException("The orderItem can't be null!");
        return orderItemRepository.save(orderItem);
    }

    public String rateProduct(Long orderItemId, Integer rate) {
        if (orderItemId == null) throw new IllegalArgumentException("The order item Id can not be null");
        OrderItem orderItem = orderItemRepository.findById(orderItemId).orElseThrow(() -> new RuntimeException("The order item does not exist"));
        if (orderItem == null) throw new IllegalArgumentException("The order item can not be null");
        if (orderItem.getRated() != null && orderItem.getRated()) return "The order item has been already rated";
        if (rate == null || rate < 0 || rate > 5) {
            throw new IllegalArgumentException("The rate should between 0 and 5");
        }
        orderItem.setRated(true);
        orderItem.setRate(rate);
        orderItemRepository.save(orderItem);
        return "Success!";
    }
}
