package com.pranayvu.pran.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pranayvu.pran.model.Contact;

public interface ContactRepo extends JpaRepository<Contact, Long> {
}
