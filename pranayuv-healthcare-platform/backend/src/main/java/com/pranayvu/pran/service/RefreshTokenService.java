package com.pranayvu.pran.service;

import com.pranayvu.pran.model.RefreshToken;
import com.pranayvu.pran.repo.RefreshTokenRepo;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Optional;

/**
 * PRD P1.1 – Refresh token lifecycle management:
 *  - Persist tokens for server-side revocation
 *  - Rotate on use (invalidate old, issue new)
 *  - Revoke all tokens on logout
 *  - Detect reuse of revoked tokens
 *  - Auto-clean expired tokens
 */
@Service
public class RefreshTokenService {

    private static final long REFRESH_TTL_DAYS = 7;

    private final RefreshTokenRepo repo;

    public RefreshTokenService(RefreshTokenRepo repo) {
        this.repo = repo;
    }

    @Transactional
    public RefreshToken store(String token, String username) {
        RefreshToken rt = new RefreshToken(
                token,
                username,
                Instant.now().plus(REFRESH_TTL_DAYS, ChronoUnit.DAYS)
        );
        return repo.save(rt);
    }

    /**
     * Validates the token. Returns the stored entity if valid.
     * Throws if expired, revoked, or not found.
     */
    public RefreshToken validate(String token) {
        Optional<RefreshToken> opt = repo.findByToken(token);
        if (opt.isEmpty()) {
            throw new IllegalArgumentException("INVALID_REFRESH_TOKEN");
        }
        RefreshToken rt = opt.get();
        if (rt.isRevoked()) {
            // Possible token reuse attack — revoke all tokens for this user
            repo.revokeAllByUsername(rt.getUsername());
            throw new IllegalArgumentException("REFRESH_TOKEN_REUSE_DETECTED");
        }
        if (rt.getExpiresAt().isBefore(Instant.now())) {
            throw new IllegalArgumentException("REFRESH_TOKEN_EXPIRED");
        }
        return rt;
    }

    /** Rotate: revoke old token, return username for new token generation. */
    @Transactional
    public String rotate(String oldToken) {
        RefreshToken rt = validate(oldToken);
        rt.setRevoked(true);
        repo.save(rt);
        return rt.getUsername();
    }

    /** Revoke all refresh tokens for a user (logout). */
    @Transactional
    public void revokeAll(String username) {
        repo.revokeAllByUsername(username);
    }

    /** Scheduled cleanup — runs every hour. */
    @Scheduled(fixedRate = 3_600_000)
    @Transactional
    public void cleanup() {
        repo.deleteExpiredAndRevoked(Instant.now());
    }
}