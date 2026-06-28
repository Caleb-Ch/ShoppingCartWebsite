package com.shoppingcart.service.impl;

import com.shoppingcart.entity.CartItem;
import com.shoppingcart.repository.CartItemRepository;
import com.shoppingcart.repository.ProductRepository;
import com.shoppingcart.repository.UserRepository;
import com.shoppingcart.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
//author:Liu Ruinan,Huang Yichen,Chen Jiale,Yan Bohao
//this class implements core business logic for cart item
//query, addition, deletion, and update, including parameter validity checks
@Service
@Transactional
public class CartServiceImpl implements CartService {
    @Autowired
    CartItemRepository cartItemRepository;
    @Autowired
    UserRepository userRepository;
    @Autowired
    ProductRepository productRepository;

    @Override
    public CartItem updateQuantity(Long cartItemId, Integer quantity) {
        if (cartItemId == null) throw new IllegalArgumentException("The cart item ID can't be null!");
        if (!cartItemRepository.existsById(cartItemId)) throw new IllegalArgumentException("The cart item with id: " + cartItemId + " doesn't exist!");
        CartItem cartItem = cartItemRepository.findByCartItemId(cartItemId);
        cartItem.setQuantity(quantity);
        return cartItemRepository.save(cartItem);
    }

    @Override
    public List<CartItem> getAllItemById(Long id) {
        if (id == null) throw new IllegalArgumentException("The user ID can't be null!");
        if (!userRepository.existsById(id)) throw new IllegalArgumentException("The user with id: " + id + " doesn't exist!");
        return cartItemRepository.findByUser_UserId(id);
    }

    @Override
    public CartItem addItem(CartItem cartItem) {
        if (cartItem == null) throw new IllegalArgumentException("The cart item reference can't be null!");
        return cartItemRepository.save(cartItem);
    }

    @Override
    public void deleteAllItemById(Long userId) {
        if (userId == null) throw new IllegalArgumentException("The user ID can't be null!");
        if (!userRepository.existsById(userId)) throw new IllegalArgumentException("The user with id: " + userId + " doesn't exist!");
        cartItemRepository.clearCart(userId);
    }

    @Override
    public void deleteItemById(Long cartItemId) {
        if (cartItemId == null) throw new IllegalArgumentException("The cart item ID can't be null!");
        if (!cartItemRepository.existsById(cartItemId)) throw new IllegalArgumentException("The cart item with id: " + cartItemId + " doesn't exist!");
        cartItemRepository.deleteById(cartItemId);
    }

    @Override
    public CartItem updateItemById(CartItem cartItem) {
        if (cartItem == null) throw new IllegalArgumentException("The cart item reference can't be null!");
        if (cartItem.getCartItemId() == null) throw new IllegalArgumentException("The cart item's id can't be null");
        return cartItemRepository.save(cartItem);
    }

    @Override
    public CartItem findItemByUserAndProduct(Long userId, Long productId) {
        if (userId == null) throw new IllegalArgumentException("The user ID can't be null!");
        if (!userRepository.existsById(userId)) throw new IllegalArgumentException("The user with id: " + userId + " doesn't exist!");
        if (productId == null) throw new IllegalArgumentException("The product ID can't be null!");
        if (!productRepository.existsById(productId)) throw new IllegalArgumentException("The product with id: " + productId + " doesn't exist!");
        Optional<CartItem> cartItem = cartItemRepository.findByUser_UserIdAndProduct_ProductId(userId, productId);
        return cartItem.orElse(null);
    }
}
