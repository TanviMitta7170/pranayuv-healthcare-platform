package com.pranayvu.pran.service;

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

    public String register(User user) {

        if (user.getUsername() == null || user.getUsername().trim().isEmpty()) {
            return "USERNAME CANNOT BE EMPTY";
        }

        if (user.getPassword() == null || user.getPassword().isEmpty()) {
            return "PASSWORD CANNOT BE EMPTY";
        }

        if (user.getPassword().length() < 6) {
            return "PASSWORD MUST BE AT LEAST 6 CHARACTERS";
        }

        if (repo.exists(user.getUsername())) {
            return "USERNAME ALREADY EXISTS";
        }

        if (user.getRole() == null) {
            user.setRole("ROLE_USER");
        }

        user.setPassword(encoder.encode(user.getPassword()));

        repo.save(user);
        return "USER REGISTERED SUCCESSFULLY";
    }

    public User login(String username, String password) {

        User user = repo.findByUsername(username);

        if (user == null) return null;

        if (encoder.matches(password, user.getPassword())) {
            return user;
        }

        return null;
    }
}
