package com.pranayvu.pran.service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.pranayvu.pran.model.Career;
import com.pranayvu.pran.repo.CareerRepo;

@Service
public class CareerService {

    private static final String UPLOAD_DIR = "uploads/resumes/";

    @Autowired
    private CareerRepo repo;

    public Career apply(
            String fullName,
            String email,
            String phone,
            String position,
            MultipartFile resume) throws IOException {

        Files.createDirectories(Paths.get(UPLOAD_DIR));

        String fileName = UUID.randomUUID() + "_" + resume.getOriginalFilename();
        Path filePath = Paths.get(UPLOAD_DIR + fileName);
        Files.write(filePath, resume.getBytes());

        Career app = new Career();
        app.setFullName(fullName);
        app.setEmail(email);
        app.setPhone(phone);
        app.setPosition(position);
        app.setResumeFileName(fileName);
        app.setResumePath(filePath.toString());

        return repo.save(app);
    }

    public List<Career> getAll() {
        return repo.findAll();
    }

    public void delete(Long id) {
        repo.findById(id).ifPresent(app -> {
            new File(app.getResumePath()).delete();
            repo.deleteById(id);
        });
    }
}
