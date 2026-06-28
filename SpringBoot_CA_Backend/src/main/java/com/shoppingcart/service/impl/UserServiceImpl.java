package com.shoppingcart.service.impl;
import com.shoppingcart.entity.User;
import com.shoppingcart.service.UserService;
import org.springframework.stereotype.Service;

import com.shoppingcart.entity.User;
import com.shoppingcart.repository.UserRepository;
import com.shoppingcart.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
//author:Liu Ruinan,Huang Yichen,Chen Hongbing,Ye Zhian
//By dependency-injecting UserRepository, this class implements full-process business logic for user registration, 
//login, information modification, and deletion
@Service
@Transactional
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public User registerUser(User user) {
        if (user.getUserName() == null || user.getUserName().trim().isEmpty()) {
            throw new IllegalArgumentException("Username cannot be empty!");
        }
        if (user.getPassword() == null || user.getPassword().trim().isEmpty()) {
            throw new IllegalArgumentException("Password cannot be empty");
        }
        if (user.getEmail() == null || user.getEmail().trim().isEmpty()) {
            throw new IllegalArgumentException("Email cannot be empty");
        }
        if (userRepository.existsByUserName(user.getUserName())) {
            throw new IllegalArgumentException("Username already exists: " + user.getUserName());
        }
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new IllegalArgumentException("The email already exists: " + user.getEmail());
        }
        return userRepository.save(user);
    }

    @Override
    public Optional<User> login(String userName, String password) {
        if (userName == null || userName.trim().isEmpty()) {
            throw new IllegalArgumentException("Username cannot be empty!");
        }
        if (password == null || password.trim().isEmpty()) {
            throw new IllegalArgumentException("Password cannot be empty");
        }
        return userRepository.findByUserNameAndPassword(userName, password);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public Optional<User> getUserById(Long userId) {
        if (userId == null) {
            throw new IllegalArgumentException("User id cannot be empty");
        }
        return userRepository.findById(userId);
    }

    @Override
    public Optional<User> getUserByUserName(String userName) {
        if (userName == null || userName.trim().isEmpty()) {
            throw new IllegalArgumentException("Username cannot be empty");
        }
        return userRepository.findByUserName(userName);
    }

    @Override
    public Optional<User> getUserByEmail(String email) {
        if (email == null || email.trim().isEmpty()) {
            throw new IllegalArgumentException("Email cannot be empty");
        }
        return userRepository.findByEmail(email);
    }

    @Override
    public User updateUserPassword(String password, Long id) {
        Optional<User> existingUserOpt = userRepository.findById(id);
        if (!existingUserOpt.isPresent()) {
            throw new RuntimeException("The user with id: " + id + " does not exist!");
        }
        User existingUser = existingUserOpt.get();
        existingUser.setPassword(password);
        return userRepository.save(existingUser);
    }

    @Override
    public User updateUserInfo(User user) {
        Optional<User> existingUserOpt = userRepository.findById(user.getUserId());
        if (!existingUserOpt.isPresent()) {
            throw new RuntimeException("The user with id: " + user.getUserId() + " does not exist!");
        }
        User existingUser = existingUserOpt.get();
        existingUser.setUserName(user.getUserName());
        existingUser.setEmail(user.getEmail());
        return userRepository.save(existingUser);
    }

    @Override
    public void deleteUser(Long userId) {
        if (userId == null) {
            throw new IllegalArgumentException("User id cannot be empty");
        }
        if (!userRepository.existsById(userId)) {
            throw new IllegalArgumentException("The user with id: " + userId + " does not exist!");
        }
        userRepository.deleteById(userId);
    }

    @Override
    public boolean isUserNameExists(String userName) {
        if (userName == null || userName.trim().isEmpty()) {
            throw new IllegalArgumentException("Username cannot be empty");
        }
        return userRepository.existsByUserName(userName);
    }

    @Override
    public boolean isEmailExists(String email) {
        if (email == null || email.trim().isEmpty()) {
            throw new IllegalArgumentException("Email cannot be empty");
        }
        return userRepository.existsByEmail(email);
    }
}
