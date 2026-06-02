package com.pranayvu.pran;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.http.ResponseEntity;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
public class SmokeTests {

    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    void productsEndpointLoads() {
        ResponseEntity<String> resp = restTemplate.getForEntity("/api/products", String.class);
        assertThat(resp.getStatusCode().is2xxSuccessful()).isTrue();
    }

    @Test
    void authMeReturnsUnauthorizedWithoutToken() {
        ResponseEntity<String> resp = restTemplate.getForEntity("/api/auth/me", String.class);
        assertThat(resp.getStatusCode().value()).isEqualTo(401);
    }
}
