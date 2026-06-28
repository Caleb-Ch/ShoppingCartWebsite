package com.shoppingcart.repository;

import com.shoppingcart.entity.Order;
import com.shoppingcart.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
//author:Liu Ruinan,Chen Jiale,Yan Bohao
//This is a data access layer interface for orders (Order), implemented based on Spring Data JPA. 
//It is used to interact with the orders table in the database, providing order query functions
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser_UserId(Long userId);
}