package com.pranayvu.pran.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pranayvu.pran.model.Career;

public interface CareerRepo extends JpaRepository<Career, Long> {
}
