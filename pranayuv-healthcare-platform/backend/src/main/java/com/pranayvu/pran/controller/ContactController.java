package com.pranayvu.pran.controller;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.pranayvu.pran.model.Contact;
import com.pranayvu.pran.repo.ContactRepo;
import com.pranayvu.pran.service.EmailService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class ContactController {

    private static final Logger log = LoggerFactory.getLogger(ContactController.class);

    @Autowired private ContactRepo contactRepo;
    @Autowired private EmailService emailService;

    @PostMapping
    public ResponseEntity<?> submitContact(@Valid @RequestBody Contact contact,
                                           HttpServletRequest req) {
        contact.setCreatedAt(LocalDateTime.now());
        Contact saved = contactRepo.save(contact);

        log.info("CONTACT | new message from='{}' email='{}' subject='{}' ip='{}'",
                saved.getName(), saved.getEmail(), saved.getSubject(), req.getRemoteAddr());

        try {
            emailService.sendContactEmail(
                saved.getName(), saved.getEmail(),
                saved.getSubject(), saved.getMessage()
            );
            log.info("CONTACT | email dispatched to sales for message id='{}'", saved.getId());
        } catch (Exception e) {
            log.warn("CONTACT | email dispatch failed id='{}' reason='{}'", saved.getId(), e.getMessage());
        }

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

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Contact>> getAllContacts() {
        return ResponseEntity.ok(contactRepo.findAll());
    }
}