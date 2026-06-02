package com.pranayvu.pran.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pranayvu.pran.model.HomeContent;

public interface HomeContentRepo extends JpaRepository<HomeContent, Long> {

    List<HomeContent> findByTypeOrderByPriorityAsc(String type);
}
