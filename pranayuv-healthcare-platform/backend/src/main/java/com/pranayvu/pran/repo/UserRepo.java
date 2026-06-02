package com.pranayvu.pran.repo;

import com.pranayvu.pran.model.User;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class UserRepo {

    private final JdbcTemplate template;

    public UserRepo(JdbcTemplate template) {
        this.template = template;
    }

    public void save(User user) {
        template.update(
            "INSERT INTO users(username,password,role) VALUES (?,?,?)",
            user.getUsername(),
            user.getPassword(),
            user.getRole()
        );
    }

    public User findByUsername(String username) {
        try {
            return template.queryForObject(
                "SELECT * FROM users WHERE username=?",
                (rs, rowNum) -> {
                    User u = new User();
                    u.setId(rs.getLong("id"));
                    u.setUsername(rs.getString("username"));
                    u.setPassword(rs.getString("password"));
                    u.setRole(rs.getString("role"));
                    return u;
                },
                username
            );
        } catch (Exception e) {
            return null;
        }
    }

    public boolean exists(String username) {
        Integer count = template.queryForObject(
            "SELECT COUNT(*) FROM users WHERE username=?",
            Integer.class,
            username
        );
        return count != null && count > 0;
    }
}
