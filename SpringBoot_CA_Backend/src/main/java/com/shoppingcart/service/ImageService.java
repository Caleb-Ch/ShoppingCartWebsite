package com.shoppingcart.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Base64;
//author:Liu Ruinan,Chen Hongbing,Ye Zhian
//It is responsible for converting image files uploaded from the frontend
//into Base64-encoded strings, which can be stored in the database
@Service
public class ImageService {
    public String convertToBase64(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty()) {
            return null;
        }
        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalArgumentException("Only supports image file uploads");
        }
        if (file.getSize() > 2 * 1024 * 1024) {
            throw new IllegalArgumentException("The image size cannot exceed 2MB");
        }
        byte[] bytes = file.getBytes();
        String base64 = Base64.getEncoder().encodeToString(bytes);
        return "data:" + contentType + ";base64," + base64;
    }
}