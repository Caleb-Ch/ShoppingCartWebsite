package com.shoppingcart.repository;

import com.shoppingcart.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
//author:Liu Ruinan,Chen Jiale,Yan Bohao
//It is used to interact with the product table in the database
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
}