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
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class ContactController {

    @Autowired
    private ContactRepo contactRepo;

    /* =====================
       PUBLIC – Submit Form
       ===================== */
    @PostMapping
    public ResponseEntity<?> submitContact(@Valid @RequestBody Contact contact) {
        contact.setCreatedAt(LocalDateTime.now());
        Contact saved = contactRepo.save(contact);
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
        List<Contact> contacts = contactRepo.findAll();

        if (contacts.isEmpty()) {
            return ResponseEntity.ok(List.of());
        }

        return ResponseEntity.ok(contacts);
    }
}
