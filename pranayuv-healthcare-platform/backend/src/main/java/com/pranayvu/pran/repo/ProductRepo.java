package com.pranayvu.pran.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pranayvu.pran.model.Product;

public interface ProductRepo extends JpaRepository<Product, Long> {
}
