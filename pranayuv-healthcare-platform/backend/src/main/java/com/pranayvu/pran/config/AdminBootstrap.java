package com.pranayvu.pran.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import com.pranayvu.pran.model.User;
import com.pranayvu.pran.repo.UserRepo;

@Component
public class AdminBootstrap implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminBootstrap.class);

    private final UserRepo userRepo;
    private final BCryptPasswordEncoder encoder;

    @Value("${app.initial-admin-username:admin}")
    private String adminUsername;

    @Value("${INITIAL_ADMIN_PASSWORD:}")
    private String initialAdminPassword;

    public AdminBootstrap(UserRepo userRepo, BCryptPasswordEncoder encoder) {
        this.userRepo = userRepo;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        try {
            if (userRepo.exists(adminUsername)) {
                log.info("Admin user '{}' already exists — skipping bootstrap.", adminUsername);
                return;
            }

            if (initialAdminPassword == null || initialAdminPassword.isBlank()) {
                log.warn("No INITIAL_ADMIN_PASSWORD provided — skipping admin bootstrap. To create an initial admin, set the environment variable INITIAL_ADMIN_PASSWORD.");
                return;
            }

            String hashed = encoder.encode(initialAdminPassword);
            User admin = new User(adminUsername, hashed, "ROLE_ADMIN");
            userRepo.save(admin);
            log.info("Created initial admin user '{}' (password not logged).", adminUsername);
        } catch (Exception e) {
            log.error("Failed to run admin bootstrap: {}", e.getMessage(), e);
        }
    }
}
