package com.shoppingcart.repository;

import com.shoppingcart.entity.CartItem;
import com.shoppingcart.entity.Product;
import com.shoppingcart.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
//author:Liu Ruinan,Chen Jiale,Yan Bohao
//This is a data access layer interface for shopping cart items (CartItem), 
//implemented based on Spring Data JPA. It is used to interact with the cart_item table in the database, 
//providing data operations such as querying and deleting cart items.
@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    CartItem findByCartItemId(Long cartItemId);
    List<CartItem> findByUser_UserId(Long userId);
    Optional<CartItem> findByUser_UserIdAndProduct_ProductId(Long userId, Long productId);
    @Modifying
    @Query("DELETE FROM CartItem ci WHERE ci.user.userId = :userId")
    void clearCart(@Param("userId") Long userId);
}