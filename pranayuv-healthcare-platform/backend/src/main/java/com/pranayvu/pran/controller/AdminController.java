package com.pranayvu.pran.controller;

import com.pranayvu.pran.model.*;
import com.pranayvu.pran.repo.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ProductRepo productRepo;
    private final AboutRepo aboutRepo;
    private final ContactRepo contactRepo;
    private final UserRepo userRepo;
    private final BCryptPasswordEncoder encoder;

    public AdminController(ProductRepo productRepo,
                           AboutRepo aboutRepo,
                           ContactRepo contactRepo,
                           UserRepo userRepo,
                           BCryptPasswordEncoder encoder) {
        this.productRepo = productRepo;
        this.aboutRepo = aboutRepo;
        this.contactRepo = contactRepo;
        this.userRepo = userRepo;
        this.encoder = encoder;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/dashboard")
    public ResponseEntity<?> dashboard() {
        return ResponseEntity.ok(Map.of("message", "WELCOME ADMIN", "role", "ADMIN"));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/create-admin")
    public ResponseEntity<?> createAdmin(@Valid @RequestBody RegisterRequest request) {
        if (userRepo.exists(request.getUsername())) {
            return ResponseEntity.badRequest().body(Map.of("message", "USERNAME ALREADY EXISTS"));
        }
        User admin = new User(
            request.getUsername().trim(),
            encoder.encode(request.getPassword()),
            "ROLE_ADMIN"
        );
        userRepo.save(admin);
        return ResponseEntity.ok(Map.of("message", "ADMIN CREATED SUCCESSFULLY", "role", "ROLE_ADMIN"));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/product")
    public ResponseEntity<?> addProduct(@Valid @RequestBody Product product) {
        Product saved = productRepo.save(product);
        return ResponseEntity.ok(Map.of("message", "PRODUCT ADDED", "id", saved.getId(), "data", saved));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/about")
    public ResponseEntity<?> updateAbout(@Valid @RequestBody AboutUs about) {
        AboutUs saved = aboutRepo.save(about);
        return ResponseEntity.ok(Map.of("message", "ABOUT UPDATED", "id", saved.getId(), "data", saved));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/company-contact")
    public ResponseEntity<?> updateCompanyContact(@Valid @RequestBody Contact contact) {
        Contact saved = contactRepo.save(contact);
        return ResponseEntity.ok(Map.of("message", "CONTACT UPDATED", "id", saved.getId(), "data", saved));
    }
}