
package com.civicconnect.controller;

import com.civicconnect.dto.response.ApiResponse;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @GetMapping("/me")
    public ApiResponse<String> getCurrentUser(
            Authentication authentication) {

        return new ApiResponse<>(
                true,
                "JWT authentication successful!",
                authentication.getName()
        );
    }
}

