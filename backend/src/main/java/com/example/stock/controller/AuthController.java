package com.example.stock.controller;

import com.example.stock.model.User;
import com.example.stock.repository.UserRepository;
import com.example.stock.security.JwtUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public AuthController(UserRepository userRepo, PasswordEncoder passwordEncoder, JwtUtils jwtUtils) {
        this.userRepo = userRepo; this.passwordEncoder = passwordEncoder; this.jwtUtils = jwtUtils;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> body){
        String username = body.get("username"); String password = body.get("password");
        var userOpt = userRepo.findByUsername(username);
        if (userOpt.isEmpty()) throw new RuntimeException("Kullanıcı bulunamadı");
        var user = userOpt.get();
        if (!passwordEncoder.matches(password, user.getPassword())) throw new RuntimeException("Geçersiz şifre");
        String token = jwtUtils.generateToken(user.getUsername(), user.getRole());
        return Map.of("token", token, "username", user.getUsername(), "role", user.getRole());
    }
}
