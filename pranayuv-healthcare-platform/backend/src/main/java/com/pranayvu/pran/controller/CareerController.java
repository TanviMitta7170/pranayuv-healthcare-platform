package com.pranayvu.pran.controller;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.pranayvu.pran.model.Career;
import com.pranayvu.pran.service.CareerService;

@RestController
@RequestMapping("/api/career")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class CareerController {

    @Autowired
    private CareerService service;

    /* =========================
       USER APPLY (PUBLIC)
       ========================= */
    @PostMapping("/apply")
    public ResponseEntity<?> apply(
            @RequestParam String fullName,
            @RequestParam String email,
            @RequestParam String phone,
            @RequestParam String position,
            @RequestParam MultipartFile resume) {

        // Validate inputs
        if (fullName == null || fullName.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Full name is required"));
        }
        if (email == null || email.trim().isEmpty() || !email.contains("@")) {
            return ResponseEntity.badRequest().body(Map.of("message", "Valid email is required"));
        }
        if (phone == null || phone.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Phone is required"));
        }
        if (position == null || position.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Position is required"));
        }
        if (resume == null || resume.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Resume file is required"));
        }

        try {
            Career application = service.apply(fullName, email, phone, position, resume);
            return ResponseEntity.ok(Map.of(
                "message", "Application submitted successfully",
                "id", application.getId(),
                "data", application
            ));
        } catch (IOException e) {
            return ResponseEntity.status(500).body(Map.of("message", "Resume upload failed: " + e.getMessage()));
        }
    }

    /* =========================
       ADMIN VIEW ALL
       ========================= */
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Career>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    /* =========================
       ADMIN DELETE
       ========================= */
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok(Map.of("message", "Application deleted successfully"));
    }

    /* =========================
       PUBLIC JOB LINK
       ========================= */
    @GetMapping("/jobs")
    public Map<String, String> linkedInJobs() {
        return Map.of(
            "label", "View Open Jobs on LinkedIn",
            "url", "https://www.linkedin.com/company/pranayuv-technologies/"
        );
    }
}
