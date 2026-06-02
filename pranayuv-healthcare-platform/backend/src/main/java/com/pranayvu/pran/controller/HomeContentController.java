package com.pranayvu.pran.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.pranayvu.pran.model.HomeContent;
import com.pranayvu.pran.service.HomeService;

@RestController
@RequestMapping("/api/home")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class HomeContentController {

    @Autowired
    private HomeService service;

    // =========================
    // PUBLIC HOME API
    // =========================
    @GetMapping
    public Map<String, List<HomeContent>> getHomePageData() {
        return service.getHomeData();
    }

    // VIEW BY TYPE – PUBLIC
    @GetMapping("/type/{type}")
    public List<HomeContent> getByType(@PathVariable String type) {
        return service.getByType(type.toUpperCase());
    }

    // =========================
    // GENERIC ADMIN CRUD – ADMIN ONLY
    // =========================
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> addContent(@RequestBody HomeContent content) {
        return ResponseEntity.ok(service.add(content));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateContent(@PathVariable Long id,
                                           @RequestBody HomeContent content) {
        return ResponseEntity.ok(service.update(id, content));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteContent(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok("Deleted successfully");
    }

    // =========================
    // SECTION – ADMIN ONLY
    // =========================
    @PostMapping("/section")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> addSection(@RequestBody HomeContent section) {

        section.setType("SECTION");

        if (section.getTitle() == null || section.getTitle().isEmpty()
                || section.getImageUrl() == null || section.getImageUrl().isEmpty()
                || section.getDescription() == null || section.getDescription().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body("Title, ImageUrl and Description are mandatory");
        }

        return ResponseEntity.ok(service.add(section));
    }

    @PutMapping("/section/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateSection(@PathVariable Long id,
                                           @RequestBody HomeContent section) {

        section.setType("SECTION");
        return ResponseEntity.ok(service.update(id, section));
    }

    @DeleteMapping("/section/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteSection(@PathVariable Long id) {

        service.delete(id);
        return ResponseEntity.ok("Section deleted successfully");
    }
}
