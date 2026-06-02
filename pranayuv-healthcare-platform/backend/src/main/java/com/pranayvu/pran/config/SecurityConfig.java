package com.pranayvu.pran.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtFilter;
    private final CustomAccessDeniedHandler accessDeniedHandler;

    public SecurityConfig(JwtAuthenticationFilter jwtFilter,
                          CustomAccessDeniedHandler accessDeniedHandler) {
        this.jwtFilter = jwtFilter;
        this.accessDeniedHandler = accessDeniedHandler;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                /* ================= PUBLIC ================= */

                .requestMatchers("/api/auth/**").permitAll()

                .requestMatchers("/api/products").permitAll()
                .requestMatchers("/api/home").permitAll()
                .requestMatchers("/api/home/type/**").permitAll()

                .requestMatchers("/api/career/apply").permitAll()
                .requestMatchers("/api/career/jobs").permitAll()

                .requestMatchers("/api/contact").permitAll()

                /* ================= ADMIN ================= */

                .requestMatchers("/api/products/**").hasRole("ADMIN")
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