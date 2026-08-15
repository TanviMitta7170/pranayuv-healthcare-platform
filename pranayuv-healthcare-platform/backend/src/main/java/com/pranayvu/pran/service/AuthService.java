package com.pranayvu.pran.service;

import com.pranayvu.pran.model.RegisterRequest;
import com.pranayvu.pran.model.User;
import com.pranayvu.pran.repo.UserRepo;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepo repo;
    private final BCryptPasswordEncoder encoder;

    public AuthService(UserRepo repo, BCryptPasswordEncoder encoder) {
        this.repo = repo;
        this.encoder = encoder;
    }

    /**
     * Public registration — role is ALWAYS set server-side to ROLE_USER.
     * No caller can escalate to ROLE_ADMIN through this method.
     */
    public String register(RegisterRequest request) {

        if (request.getUsername() == null || request.getUsername().trim().isEmpty()) {
            return "USERNAME CANNOT BE EMPTY";
        }

        if (request.getPassword() == null || request.getPassword().isEmpty()) {
            return "PASSWORD CANNOT BE EMPTY";
        }

        if (request.getPassword().length() < 6) {
            return "PASSWORD MUST BE AT LEAST 6 CHARACTERS";
        }

        if (repo.exists(request.getUsername().trim())) {
            return "USERNAME ALREADY EXISTS";
        }

        // Role is always ROLE_USER — never accepted from client
        User user = new User(
            request.getUsername().trim(),
            encoder.encode(request.getPassword()),
            "ROLE_USER"
        );

        repo.save(user);
        return "USER REGISTERED SUCCESSFULLY";
    }

    public User login(String username, String password) {
        User user = repo.findByUsername(username);
        if (user == null) return null;
        if (encoder.matches(password, user.getPassword())) return user;
        return null;
    }
}