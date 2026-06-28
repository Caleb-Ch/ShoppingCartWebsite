package com.shoppingcart.repository;

import com.shoppingcart.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
//author:Liu Ruinan,Chen Jiale,Yan Bohao
// It is used to interact with the user table in the database. 
//In addition to inherited general CRUD methods, it defines specific query methods for users
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUserName(String userName);
    Optional<User> findByEmail(String email);
    boolean existsByUserName(String userName);
    boolean existsByEmail(String email);
    Optional<User> findByUserNameAndPassword(String userName, String password);
}