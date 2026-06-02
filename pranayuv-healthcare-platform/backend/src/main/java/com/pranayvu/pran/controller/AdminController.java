package com.pranayvu.pran.controller;

import com.pranayvu.pran.model.*;
import com.pranayvu.pran.repo.*;
import com.pranayvu.pran.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class AdminController {

    private final ProductRepo productRepo;
    private final AboutRepo aboutRepo;
    private final ContactRepo contactRepo;
    private final AuthService authService;

    public AdminController(ProductRepo productRepo,
                           AboutRepo aboutRepo,
                           ContactRepo contactRepo,
                           AuthService authService) {
        this.productRepo = productRepo;
        this.aboutRepo = aboutRepo;
        this.contactRepo = contactRepo;
        this.authService = authService;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/dashboard")
    public ResponseEntity<?> dashboard() {
        return ResponseEntity.ok(Map.of("message", "WELCOME ADMIN", "role", "ADMIN"));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/create-admin")
    public ResponseEntity<?> createAdmin(@Valid @RequestBody User user) {
        user.setRole("ROLE_ADMIN");
        String result = authService.register(user);
        return ResponseEntity.ok(Map.of(
            "message", result,
            "role", "ADMIN"
        ));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/product")
    public ResponseEntity<?> addProduct(@Valid @RequestBody Product product) {
        Product saved = productRepo.save(product);
        return ResponseEntity.ok(Map.of(
            "message", "PRODUCT ADDED",
            "id", saved.getId(),
            "data", saved
        ));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/about")
    public ResponseEntity<?> updateAbout(@Valid @RequestBody AboutUs about) {
        AboutUs saved = aboutRepo.save(about);
        return ResponseEntity.ok(Map.of(
            "message", "ABOUT UPDATED",
            "id", saved.getId(),
            "data", saved
        ));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/company-contact")
    public ResponseEntity<?> updateCompanyContact(@Valid @RequestBody Contact contact) {
        Contact saved = contactRepo.save(contact);
        return ResponseEntity.ok(Map.of(
            "message", "CONTACT UPDATED",
            "id", saved.getId(),
            "data", saved
        ));
    }
}
