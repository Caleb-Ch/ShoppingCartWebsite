package com.shoppingcart.service;

import com.shoppingcart.entity.User;

import java.util.List;
import java.util.Optional;
//author:Liu Ruinan,Chen Hongbing,Ye Zhian
//It encapsulates business logic related to user management
public interface UserService {
    User registerUser(User user);
    Optional<User> login(String userName, String password);
    List<User> getAllUsers();
    Optional<User> getUserById(Long userId);
    Optional<User> getUserByUserName(String userName);
    Optional<User> getUserByEmail(String email);
    User updateUserInfo(User user);
    User updateUserPassword(String password, Long id);
    void deleteUser(Long userId);
    boolean isUserNameExists(String userName);
    boolean isEmailExists(String email);
}
