package com.pranayvu.pran.controller;

import com.pranayvu.pran.config.JwtUtil;
import com.pranayvu.pran.model.*;
import com.pranayvu.pran.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtUtil jwtUtil;
    private final com.pranayvu.pran.repo.UserRepo userRepo;

    public AuthController(AuthService authService, JwtUtil jwtUtil, com.pranayvu.pran.repo.UserRepo userRepo) {
        this.authService = authService;
        this.jwtUtil = jwtUtil;
        this.userRepo = userRepo;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        User validUser = authService.login(user.getUsername(), user.getPassword());
        if (validUser == null) {
            return ResponseEntity.status(401).body(Map.of("message", "INVALID CREDENTIALS"));
        }
        String accessToken = jwtUtil.generateAccessToken(validUser.getUsername(), validUser.getRole());
        String refreshToken = jwtUtil.generateRefreshToken(validUser.getUsername());
        return ResponseEntity.ok(new AuthResponse(accessToken, refreshToken));
    }

    /**
     * Public registration — uses RegisterRequest DTO which has NO role field.
     * Role is always assigned server-side as ROLE_USER in AuthService.
     */
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        String result = authService.register(request);
        if (result.equals("USER REGISTERED SUCCESSFULLY")) {
            return ResponseEntity.ok(Map.of("message", result));
        }
        return ResponseEntity.badRequest().body(Map.of("message", result));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(@RequestHeader(name = "Authorization", required = false) String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body(Map.of("message", "MISSING_TOKEN"));
        }
        String token = authHeader.substring(7);
        if (!jwtUtil.validateToken(token)) {
            return ResponseEntity.status(401).body(Map.of("message", "INVALID_TOKEN"));
        }
        String username = jwtUtil.extractUsername(token);
        String role = jwtUtil.extractRole(token);
        return ResponseEntity.ok(Map.of("username", username, "role", role));
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(@RequestBody Map<String, String> body) {
        String refreshToken = body.get("refreshToken");
        if (refreshToken == null || refreshToken.isEmpty()) {
            return ResponseEntity.status(400).body(Map.of("message", "MISSING_REFRESH_TOKEN"));
        }
        if (!jwtUtil.validateToken(refreshToken)) {
            return ResponseEntity.status(401).body(Map.of("message", "INVALID_REFRESH_TOKEN"));
        }
        String username = jwtUtil.extractUsername(refreshToken);
        if (username == null) {
            return ResponseEntity.status(401).body(Map.of("message", "INVALID_REFRESH_TOKEN"));
        }
        var user = userRepo.findByUsername(username);
        if (user == null) {
            return ResponseEntity.status(401).body(Map.of("message", "USER_NOT_FOUND"));
        }
        String role = jwtUtil.extractRole(refreshToken);
        String newAccessToken = jwtUtil.generateAccessToken(username, role != null ? role : user.getRole());
        return ResponseEntity.ok(Map.of("accessToken", newAccessToken));
    }
}