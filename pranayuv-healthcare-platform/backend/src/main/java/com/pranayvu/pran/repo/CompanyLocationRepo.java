package com.pranayvu.pran.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pranayvu.pran.model.CompanyLocation;

public interface CompanyLocationRepo extends JpaRepository<CompanyLocation, Long> {
}
