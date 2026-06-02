package com.pranayvu.pran.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.pranayvu.pran.model.AboutUs;
import com.pranayvu.pran.model.CompanyLocation;
import com.pranayvu.pran.service.AboutService;
import com.pranayvu.pran.service.CompanyLocationService;

@RestController
@RequestMapping("/api/about")
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class AboutController {

    private final AboutService aboutService;
    private final CompanyLocationService locationService;

    public AboutController(AboutService aboutService,
                           CompanyLocationService locationService) {
        this.aboutService = aboutService;
        this.locationService = locationService;
    }

    /* =====================
       ABOUT SECTIONS – PUBLIC
       ===================== */
    @GetMapping
    public ResponseEntity<?> getAbout() {
        List<AboutUs> aboutList = aboutService.getAll();
        if (aboutList.isEmpty()) {
            return ResponseEntity.ok("No about sections available at the moment.");
        }
        return ResponseEntity.ok(aboutList);
    }

    /* =====================
       ABOUT SECTIONS – ADMIN
       ===================== */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> create(@RequestBody AboutUs about) {
        return ResponseEntity.ok(aboutService.createJson(about));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody AboutUs about) {
        return ResponseEntity.ok(aboutService.update(id, about));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        aboutService.delete(id);
        return ResponseEntity.ok("Deleted successfully");
    }

    /* =====================
       COMPANY LOCATIONS – PUBLIC
       ===================== */
    @GetMapping("/locations")
    public ResponseEntity<?> getLocations() {
        List<CompanyLocation> locations = locationService.getAllLocations();
        if (locations.isEmpty()) {
            return ResponseEntity.ok("No company locations found.");
        }
        return ResponseEntity.ok(locations);
    }

    /* =====================
       COMPANY LOCATIONS – ADMIN
       ===================== */
    @PostMapping("/locations")
    @PreAuthorize("hasRole('ADMIN')")
    public CompanyLocation addLocation(@RequestBody CompanyLocation location) {
        return locationService.add(location);
    }

    @PutMapping("/locations/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public CompanyLocation updateLocation(@PathVariable Long id, @RequestBody CompanyLocation location) {
        return locationService.update(id, location);
    }

    @DeleteMapping("/locations/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String deleteLocation(@PathVariable Long id) {
        locationService.delete(id);
        return "Location deleted";
    }
}
