package com.shoppingcart.service;

import com.shoppingcart.entity.CartItem;

import java.util.List;
//author:Liu Ruinan,Chen Hongbing,Ye Zhian
//The interface encapsulates business logic related to cart items, 
//such as querying, adding, deleting, and updating, providing an invocation entry for the controller.
public interface CartService {
    List<CartItem> getAllItemById(Long id);
    CartItem addItem(CartItem cartItem);
    void deleteAllItemById(Long userId);
    void deleteItemById(Long cartItemId);
    CartItem updateItemById(CartItem cartItem);
    CartItem updateQuantity(Long cartItemId, Integer quantity);
    CartItem findItemByUserAndProduct(Long userId, Long productId);
}
