package com.rv.bank.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.rv.bank.login.JwtService;
import com.rv.bank.login.LoginRequest;
import com.rv.bank.login.LoginResponse;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class AuthController {

    @Value("${jwt.username}")
    private String username;

    @Value("${jwt.password}")
    private String password;

    private final JwtService jwtService;

    public AuthController(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody LoginRequest request) {

        if (username.equals(request.getUsername())
                && password.equals(request.getPassword())) {

            String token =
                    jwtService.generateToken(request.getUsername());

            return ResponseEntity.ok(
                    new LoginResponse(token)
            );
        }

        return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .body("Invalid username or password");
    }
}