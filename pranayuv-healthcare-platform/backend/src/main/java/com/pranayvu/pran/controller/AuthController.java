package com.pranayvu.pran.controller;

import com.pranayvu.pran.config.JwtUtil;
import com.pranayvu.pran.model.*;
import com.pranayvu.pran.service.AuthService;
import com.pranayvu.pran.service.RefreshTokenService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final Logger log = LoggerFactory.getLogger(AuthController.class);

    private final AuthService authService;
    private final JwtUtil jwtUtil;
    private final com.pranayvu.pran.repo.UserRepo userRepo;
    private final RefreshTokenService refreshTokenService;

    public AuthController(AuthService authService,
                          JwtUtil jwtUtil,
                          com.pranayvu.pran.repo.UserRepo userRepo,
                          RefreshTokenService refreshTokenService) {
        this.authService         = authService;
        this.jwtUtil             = jwtUtil;
        this.userRepo            = userRepo;
        this.refreshTokenService = refreshTokenService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user, HttpServletRequest req) {
        User validUser = authService.login(user.getUsername(), user.getPassword());
        if (validUser == null) {
            log.warn("AUTH | login failed for username='{}' ip='{}'",
                    user.getUsername(), req.getRemoteAddr());
            return ResponseEntity.status(401).body(Map.of("message", "INVALID CREDENTIALS"));
        }

        String accessToken  = jwtUtil.generateAccessToken(validUser.getUsername(), validUser.getRole());
        String refreshToken = jwtUtil.generateRefreshToken(validUser.getUsername());

        // Persist refresh token for server-side lifecycle management
        refreshTokenService.store(refreshToken, validUser.getUsername());

        log.info("AUTH | login success username='{}' role='{}' ip='{}'",
                validUser.getUsername(), validUser.getRole(), req.getRemoteAddr());

        return ResponseEntity.ok(new AuthResponse(accessToken, refreshToken));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request,
                                      HttpServletRequest req) {
        String result = authService.register(request);
        if (result.equals("USER REGISTERED SUCCESSFULLY")) {
            log.info("AUTH | register success username='{}' ip='{}'",
                    request.getUsername(), req.getRemoteAddr());
            return ResponseEntity.ok(Map.of("message", result));
        }
        log.warn("AUTH | register rejected username='{}' reason='{}' ip='{}'",
                request.getUsername(), result, req.getRemoteAddr());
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
        String role     = jwtUtil.extractRole(token);
        return ResponseEntity.ok(Map.of("username", username, "role", role));
    }

    /**
     * PRD P1.1 – Refresh token rotation:
     * Validates old token, revokes it, issues new access + refresh tokens.
     */
    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(@RequestBody Map<String, String> body,
                                     HttpServletRequest req) {
        String oldRefreshToken = body.get("refreshToken");
        if (oldRefreshToken == null || oldRefreshToken.isEmpty()) {
            return ResponseEntity.status(400).body(Map.of("message", "MISSING_REFRESH_TOKEN"));
        }

        try {
            // Validate JWT signature/expiry first
            if (!jwtUtil.validateToken(oldRefreshToken)) {
                return ResponseEntity.status(401).body(Map.of("message", "INVALID_REFRESH_TOKEN"));
            }

            // Rotate: revoke old token, get username
            String username = refreshTokenService.rotate(oldRefreshToken);

            User user = userRepo.findByUsername(username);
            if (user == null) {
                return ResponseEntity.status(401).body(Map.of("message", "USER_NOT_FOUND"));
            }

            // Issue new tokens
            String newAccessToken  = jwtUtil.generateAccessToken(username, user.getRole());
            String newRefreshToken = jwtUtil.generateRefreshToken(username);
            refreshTokenService.store(newRefreshToken, username);

            log.info("AUTH | token rotated username='{}' ip='{}'", username, req.getRemoteAddr());

            return ResponseEntity.ok(Map.of(
                "accessToken",  newAccessToken,
                "refreshToken", newRefreshToken
            ));

        } catch (IllegalArgumentException e) {
            log.warn("AUTH | refresh rejected reason='{}' ip='{}'", e.getMessage(), req.getRemoteAddr());
            return ResponseEntity.status(401).body(Map.of("message", e.getMessage()));
        }
    }

    /**
     * PRD P1.1 – Logout: revokes all refresh tokens for the user.
     */
    @PostMapping("/logout")
    public ResponseEntity<?> logout(@RequestHeader(name = "Authorization", required = false) String authHeader,
                                    HttpServletRequest req) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            if (jwtUtil.validateToken(token)) {
                String username = jwtUtil.extractUsername(token);
                refreshTokenService.revokeAll(username);
                log.info("AUTH | logout username='{}' ip='{}'", username, req.getRemoteAddr());
            }
        }
        return ResponseEntity.ok(Map.of("message", "LOGGED OUT"));
    }
}