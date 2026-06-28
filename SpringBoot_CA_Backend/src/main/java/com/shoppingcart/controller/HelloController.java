package com.shoppingcart.controller;


import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
//author:Liu Ruinan,Huang Yichen
//it provides a basic API endpoint: accessing /hello returns the text "hello".
@RestController

public class HelloController {
    @RequestMapping("/hello")
    public String hello() {
        return "hello";
    }
}
