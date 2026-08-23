package com.pranayvu.pran.model;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Persisted refresh token for server-side revocation and rotation.
 * PRD P1.1: Refresh token rotation + revocation on logout.
 */
@Entity
@Table(name = "refresh_tokens")
public class RefreshToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 512)
    private String token;

    @Column(nullable = false)
    private String username;

    @Column(nullable = false)
    private Instant expiresAt;

    @Column(nullable = false)
    private boolean revoked = false;

    public RefreshToken() {}

    public RefreshToken(String token, String username, Instant expiresAt) {
        this.token     = token;
        this.username  = username;
        this.expiresAt = expiresAt;
    }

    public Long    getId()        { return id; }
    public String  getToken()     { return token; }
    public String  getUsername()  { return username; }
    public Instant getExpiresAt() { return expiresAt; }
    public boolean isRevoked()    { return revoked; }
    public void    setRevoked(boolean revoked) { this.revoked = revoked; }
}