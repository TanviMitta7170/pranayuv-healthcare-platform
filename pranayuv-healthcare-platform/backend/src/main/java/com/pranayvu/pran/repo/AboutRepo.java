package com.pranayvu.pran.repo;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.pranayvu.pran.model.AboutUs;

public interface AboutRepo extends JpaRepository<AboutUs, Long> {
    List<AboutUs> findAllByOrderByPositionAsc();
}
