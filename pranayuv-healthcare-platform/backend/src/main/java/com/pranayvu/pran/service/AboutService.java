package com.pranayvu.pran.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.pranayvu.pran.model.AboutUs;
import com.pranayvu.pran.repo.AboutRepo;

@Service
public class AboutService {

    private final AboutRepo repo;

    public AboutService(AboutRepo repo) {
        this.repo = repo;
    }

    /* ===== PUBLIC ===== */
    public List<AboutUs> getAll() {
        return repo.findAllByOrderByPositionAsc();
    }

    /* ===== ADMIN ===== */
    public AboutUs createJson(AboutUs about) {
        return repo.save(about);
    }

    public AboutUs update(Long id, AboutUs updated) {
        AboutUs existing = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Section not found"));

        existing.setTitle(updated.getTitle());
        existing.setContent(updated.getContent());
        existing.setType(updated.getType());
        existing.setPosition(updated.getPosition());
        existing.setMediaFile(updated.getMediaFile());

        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
