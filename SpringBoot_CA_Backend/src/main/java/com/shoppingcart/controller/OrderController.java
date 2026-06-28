package com.shoppingcart.controller;

import com.shoppingcart.dto.AddOrderDTO;
import com.shoppingcart.dto.AddOrderItemDTO;
import com.shoppingcart.entity.Order;
import com.shoppingcart.entity.OrderItem;
import com.shoppingcart.entity.Product;
import com.shoppingcart.service.OrderService;
import com.shoppingcart.service.ProductService;
import com.shoppingcart.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
//author:Liu Ruinan,Huang Yichen
//this class handle the frontend order-related requests,
//coordinating the service layer to process data, and returning results.
@RestController
@RequestMapping("/order")
public class OrderController {
    @Autowired
    private OrderService orderService;
    @Autowired
    private UserService userService;
    @Autowired
    private ProductService productService;
    @GetMapping("/getOrder/{userId}")
    public List<Order> getOrdersById(@PathVariable Long userId) {
        return orderService.getAllOrdersById(userId);
    }
    @GetMapping("/getOrderItem/{orderId}")
    public List<OrderItem> getOrderItemsById(@PathVariable Long orderId) {
        return orderService.getAllOrderItemsById(orderId);
    }
    @PostMapping("/addOrder")
    @ResponseBody
    public Order addOrder(@RequestBody AddOrderDTO addOrderDTO) {
        Long userId = addOrderDTO.getUserId();
        Order order = new Order(userService.getUserById(userId).
                orElseThrow(() -> new RuntimeException("The user with id: " + userId + " does not exist!")), LocalDateTime.now(), addOrderDTO.getTotalAmount(), addOrderDTO.getShippingAddress(), addOrderDTO.getPhoneNumber());
        return orderService.addOrder(order);
    }
    @PostMapping("/addOrderItem")
    @ResponseBody
    public OrderItem addOrderItem(@RequestBody AddOrderItemDTO addOrderItemDTO) {
        Long orderId = addOrderItemDTO.getOrderId();
        Long productId = addOrderItemDTO.getProductId();
        Product product = productService.getProductById(productId)
                .orElseThrow(() -> new RuntimeException("The product with id: " + productId + "does not exist!"));
        OrderItem orderItem = new OrderItem(orderService.getOrderById(orderId),product,
                addOrderItemDTO.getQuantity(), addOrderItemDTO.getUnitPrice());
        product.setStockQuantity(product.getStockQuantity() - addOrderItemDTO.getQuantity());
        productService.updateProduct(product);
        return orderService.addOrderItem(orderItem);
    }

    @PostMapping("/rateItem/{orderItemId}/{rate}")
    public String rateProduct(@PathVariable Long orderItemId, @PathVariable Integer rate) {
        return orderService.rateProduct(orderItemId, rate);
    }
}
