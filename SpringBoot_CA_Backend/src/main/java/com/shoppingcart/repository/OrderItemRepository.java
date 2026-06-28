package com.shoppingcart.repository;

import com.shoppingcart.entity.Order;
import com.shoppingcart.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
//author:Liu Ruinan,Chen Jiale,Yan Bohao
//It is used to interact with the order_item table in the database, 
//providing query functions for order items—especially queries related to associated orders, products, and ratings.
@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByOrder_OrderId(Long orderId);
    List<OrderItem> findByProduct_ProductId(Long productId);
    @Query("SELECT AVG(oi.rate) FROM OrderItem oi WHERE oi.product.productId = :productId AND oi.rated = true AND oi.rate IS NOT NULL")
    Double findAverageRatingByProductId(@Param("productId") Long productId);
    @Query("SELECT COUNT(oi) FROM OrderItem oi WHERE oi.product.productId = :productId AND oi.rated = true AND oi.rate IS NOT NULL")
    Long countRatingsByProductId(@Param("productId") Long productId);
    @Query("SELECT oi.rate FROM OrderItem oi WHERE oi.product.productId = :productId AND oi.rated = true AND oi.rate IS NOT NULL")
    List<Integer> findAllRatingsByProductId(@Param("productId") Long productId);
}