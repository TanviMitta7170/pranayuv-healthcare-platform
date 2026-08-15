package com.pranayvu.pran.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfigurationSource;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtFilter;
    private final CustomAccessDeniedHandler accessDeniedHandler;
    private final CorsConfigurationSource corsConfigurationSource;

    public SecurityConfig(JwtAuthenticationFilter jwtFilter,
                          CustomAccessDeniedHandler accessDeniedHandler,
                          CorsConfigurationSource corsConfigurationSource) {
        this.jwtFilter = jwtFilter;
        this.accessDeniedHandler = accessDeniedHandler;
        this.corsConfigurationSource = corsConfigurationSource;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            // CORS must be configured at the Spring Security level so that
            // OPTIONS preflight requests are handled before security checks.
            .cors(cors -> cors.configurationSource(corsConfigurationSource))
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                /* ================= PUBLIC ================= */
                .requestMatchers("/api/auth/**").permitAll()

                .requestMatchers("/api/products").permitAll()
                .requestMatchers("/api/products/**").permitAll()
                .requestMatchers("/api/home").permitAll()
                .requestMatchers("/api/home/type/**").permitAll()

                .requestMatchers("/api/career/apply").permitAll()
                .requestMatchers("/api/career/jobs").permitAll()

                .requestMatchers("/api/contact").permitAll()

                /* ================= ADMIN ================= */
                .requestMatchers("/api/home/**").hasRole("ADMIN")
                .requestMatchers("/api/career/**").hasRole("ADMIN")
                .requestMatchers("/api/contact/**").hasRole("ADMIN")

                /* ================= OTHERS ================= */
                .anyRequest().authenticated()
            )

            /* JWT FILTER */
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)

            /* SECURITY HEADERS */
            .headers(headers -> headers
                .contentSecurityPolicy(c ->
                    c.policyDirectives("default-src 'self'")
                )
                .frameOptions(frame -> frame.sameOrigin())
            )

            /* EXCEPTION HANDLING */
            .exceptionHandling(ex -> ex
                .accessDeniedHandler(accessDeniedHandler)
            );

        return http.build();
    }
}