package com.pranayvu.pran.controller;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.pranayvu.pran.model.Contact;
import com.pranayvu.pran.repo.ContactRepo;
import com.pranayvu.pran.service.EmailService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class ContactController {

    @Autowired
    private ContactRepo contactRepo;

    @Autowired
    private EmailService emailService;

    /* =====================
       PUBLIC – Submit Form
       ===================== */
    @PostMapping
    public ResponseEntity<?> submitContact(@Valid @RequestBody Contact contact) {
        contact.setCreatedAt(LocalDateTime.now());
        Contact saved = contactRepo.save(contact);

        // Send email notification (non-blocking — failure won't affect response)
        emailService.sendContactEmail(
            saved.getName(),
            saved.getEmail(),
            saved.getSubject(),
            saved.getMessage()
        );

        return ResponseEntity.ok(Map.of(
            "message", "Message received successfully",
            "id", saved.getId(),
            "data", Map.of(
                "id", saved.getId(),
                "email", saved.getEmail(),
                "createdAt", saved.getCreatedAt()
            )
        ));
    }

    /* =====================
       ADMIN – View All Messages
       ===================== */
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Contact>> getAllContacts() {
        return ResponseEntity.ok(contactRepo.findAll());
    }
}