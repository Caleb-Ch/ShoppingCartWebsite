package com.shoppingcart.controller;

import com.shoppingcart.entity.User;
import com.shoppingcart.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;
import java.util.Optional;
//author:Liu Ruinan,Huang Yichen
//This class is a REST controller for the user module,
//responsible for handling frontend HTTP requests related to user registration, login, CRUD operations,
//and uniqueness verification of usernames/emails,
//processing business logic by invoking UserService and returning JSON responses.
@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping
    @ResponseBody
    public List<User> getAllUsersApi() {
        return userService.getAllUsers();
    }

    @GetMapping("/{id}")
    @ResponseBody
    public User getUserByIdApi(@PathVariable Long id) {
        return userService.getUserById(id)
                .orElseThrow(() -> new RuntimeException("The user with id: " + id + " does not exist!"));
    }

    @PostMapping("/register")
    @ResponseBody
    public User registerUserApi(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @PostMapping("/login")
    @ResponseBody
    public User loginUserApi(@RequestParam String userName,
                             @RequestParam String password) {
        return userService.login(userName, password)
                .orElseThrow(() -> new RuntimeException("Incorrect username or password"));
    }

    @PutMapping("/{id}")
    @ResponseBody
    public User updateUserApi(@PathVariable Long id, @RequestBody User user) {
        user.setUserId(id);
        return userService.updateUserInfo(user);
    }

    @PostMapping("/change-password/{id}")
    @ResponseBody
    public User updateUserPassword(@PathVariable Long id, @RequestBody String password) {
        return userService.updateUserPassword(password, id);
    }

    @DeleteMapping("/{id}")
    @ResponseBody
    public String deleteUserApi(@PathVariable Long id) {
        userService.deleteUser(id);
        return "User deleted successfully";
    }

    @GetMapping("/check-username")
    @ResponseBody
    public boolean checkUsernameExists(@RequestParam String userName) {
        return userService.isUserNameExists(userName);
    }

    @GetMapping("/check-email")
    @ResponseBody
    public boolean checkEmailExists(@RequestParam String email) {
        return userService.isEmailExists(email);
    }
}