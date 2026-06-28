package com.shoppingcart.controller;


import com.shoppingcart.dto.CartItemRequestDTO;
import com.shoppingcart.dto.UpdateCartItemQuantityDTO;
import com.shoppingcart.entity.CartItem;
import com.shoppingcart.entity.Product;
import com.shoppingcart.entity.User;
import com.shoppingcart.service.CartService;
import com.shoppingcart.service.ProductService;
import com.shoppingcart.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
//author:Liu Ruinan,Huang Yichen
//This class is a REST controller for the shopping cart module
//which receives frontend HTTP requests related to shopping cart operations
//invokes corresponding services to handle business logic, and returns JSON responses.
@RestController
@RequestMapping("/cart")
public class CartController {
    @Autowired
    private CartService cartService;
    @Autowired
    private UserService userService;
    @Autowired
    private ProductService productService;

    @GetMapping("/{id}")
    @ResponseBody
    public List<CartItem> getAllCartItemsByUserId(@PathVariable Long id) {
        return cartService.getAllItemById(id);
    }

    @PostMapping("/add")
    @ResponseBody
    public CartItem addCartItem(@RequestBody CartItemRequestDTO cartItemRequestDTO) {
        Long userId = cartItemRequestDTO.getUserId();
        Long productId = cartItemRequestDTO.getProductId();
        User user = userService.getUserById(userId)
                .orElseThrow(() -> new RuntimeException("The user does not exist，ID: " + userId));
        Product product = productService.getProductById(productId)
                .orElseThrow(() -> new RuntimeException("The product does not exist，ID: " + productId));
        CartItem cartItem = new CartItem(user, product, cartItemRequestDTO.getQuantity());
        return cartService.addItem(cartItem);
    }

    @PutMapping("/updateQuantity")
    public CartItem updateQuantity(@RequestBody UpdateCartItemQuantityDTO updateDTO) {
        Long cartItemId = updateDTO.getCartItemId();
        Integer newQuantity = updateDTO.getQuantity();
        return cartService.updateQuantity(cartItemId, newQuantity);
    }

    @DeleteMapping("/deleteAll/{userId}")
    public String deleteAllItems(@PathVariable Long userId) {
        cartService.deleteAllItemById(userId);
        return "delete success";
    }

    @DeleteMapping("/delete/{cartItemId}")
    public String deleteItem(@PathVariable Long cartItemId) {
        cartService.deleteItemById(cartItemId);
        return "delete success";
    }

    @GetMapping("/find/{userId}/{productId}")
    public ResponseEntity<?> existItem(@PathVariable Long userId, @PathVariable Long productId) {
        try {
            CartItem cartItem = cartService.findItemByUserAndProduct(userId, productId);
            if (cartItem == null) {
                return ResponseEntity.noContent().build();
            }
            return ResponseEntity.ok(cartItem);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
