package com.pranayvu.pran.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.pranayvu.pran.model.CompanyLocation;
import com.pranayvu.pran.repo.CompanyLocationRepo;

@Service
public class CompanyLocationService {

    private final CompanyLocationRepo repo;

    public CompanyLocationService(CompanyLocationRepo repo) {
        this.repo = repo;
    }

    /* ===== PUBLIC ===== */
    public List<CompanyLocation> getAllLocations() {
        return repo.findAll();
    }

    /* ===== ADMIN ===== */
    public CompanyLocation add(CompanyLocation location) {
        return repo.save(location);
    }

    public CompanyLocation update(Long id, CompanyLocation updated) {
        CompanyLocation existing = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Location not found"));

        existing.setCountry(updated.getCountry());
        existing.setCity(updated.getCity());
        existing.setLatitude(updated.getLatitude());
        existing.setLongitude(updated.getLongitude());
        existing.setLabel(updated.getLabel());

        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
