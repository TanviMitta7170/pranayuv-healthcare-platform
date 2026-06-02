package com.pranayvu.pran.service;


import java.util.List;
import com.pranayvu.pran.model.Product;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pranayvu.pran.repo.ProductRepo;

@Service
public class ProductService {

    @Autowired
    private ProductRepo productRepo;

    // READ – accessible to ALL
    public List<Product> getAllProducts() {
        return productRepo.findAll();
    }

    public Product getProductById(Long id) {
        return productRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }

    // CREATE – ADMIN only
    public Product addProduct(Product product) {
        return productRepo.save(product);
    }

    // UPDATE – ADMIN only
    public Product updateProduct(Long id, Product updatedProduct) {
        Product product = getProductById(id);

        product.setName(updatedProduct.getName());
        product.setPrice(updatedProduct.getPrice());
        product.setDescription(updatedProduct.getDescription());

        return productRepo.save(product);
    }

    // DELETE – ADMIN only
    public void deleteProduct(Long id) {
        productRepo.deleteById(id);
    }
}
