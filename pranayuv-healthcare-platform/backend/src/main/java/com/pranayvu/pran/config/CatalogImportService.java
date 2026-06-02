package com.pranayvu.pran.config;

import com.pranayvu.pran.model.Product;
import com.pranayvu.pran.repo.ProductRepo;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.File;
import java.io.IOException;
import java.io.Reader;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class CatalogImportService {

    private static final Logger log = LoggerFactory.getLogger(CatalogImportService.class);

    private final ProductRepo productRepo;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public CatalogImportService(ProductRepo productRepo) {
        this.productRepo = productRepo;
    }

    /**
     * Import products from CSV or JSON in product-catalog/.
     * Returns a list of valid Product entities (not yet saved).
     */
    public List<Product> importProductsFromCatalog() {
        Path csvPath = Path.of("product-catalog", "products.csv");
        Path jsonPath = Path.of("product-catalog", "products.json");

        try {
            if (Files.exists(csvPath)) {
                log.info("Found catalog CSV: {}", csvPath);
                return parseCsv(csvPath.toFile());
            } else if (Files.exists(jsonPath)) {
                log.info("Found catalog JSON: {}", jsonPath);
                return parseJson(jsonPath.toFile());
            } else {
                log.info("No catalog file found at product-catalog/products.csv or products.json");
                return List.of();
            }
        } catch (Exception e) {
            log.warn("Catalog import error: {}", e.getMessage());
            return List.of();
        }
    }

    private List<Product> parseCsv(File csvFile) {
        List<Product> results = new ArrayList<>();
        try (Reader reader = Files.newBufferedReader(csvFile.toPath())) {
            CSVParser parser = CSVFormat.DEFAULT
                    .withFirstRecordAsHeader()
                    .withIgnoreEmptyLines()
                    .withTrim()
                    .parse(reader);

            int row = 0;
            for (CSVRecord record : parser) {
                row++;
                try {
                    Product p = mapRecordToProduct(record.toMap());
                    if (p != null) results.add(p);
                } catch (Exception ex) {
                    log.warn("Skipping malformed CSV row {}: {}", row, ex.getMessage());
                }
            }
        } catch (IOException e) {
            log.warn("Failed to read CSV catalog: {}", e.getMessage());
        }
        return results;
    }

    private List<Product> parseJson(File jsonFile) {
        List<Product> results = new ArrayList<>();
        try {
            List<Map<String, Object>> items = objectMapper.readValue(jsonFile, new TypeReference<>() {});
            int idx = 0;
            for (Map<String, Object> map : items) {
                idx++;
                try {
                    Product p = mapRecordToProduct(map);
                    if (p != null) results.add(p);
                } catch (Exception ex) {
                    log.warn("Skipping malformed JSON entry {}: {}", idx, ex.getMessage());
                }
            }
        } catch (IOException e) {
            log.warn("Failed to read JSON catalog: {}", e.getMessage());
        }
        return results;
    }

    /**
     * Map a generic key/value map (CSV or JSON) to a Product entity.
     * Returns null if the row is invalid and should be skipped.
     */
    private Product mapRecordToProduct(Map<String, ?> map) {
        String name = getString(map, "name");
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("missing required 'name'");
        }

        String description = getString(map, "description");
        String category = getString(map, "category");
        String imageUrl = getString(map, "imageUrl");
        if (imageUrl == null) imageUrl = getString(map, "image_url");

        BigDecimal price = null;
        String priceRaw = getString(map, "price");
        if (priceRaw != null && !priceRaw.isBlank()) {
            try {
                price = new BigDecimal(priceRaw.replaceAll("[₹,\\s]", ""));
            } catch (Exception e) {
                throw new IllegalArgumentException("invalid price: " + priceRaw);
            }
        }

        int stock = 0;
        String stockRaw = getString(map, "stockQuantity");
        if (stockRaw == null) stockRaw = getString(map, "stock_quantity");
        if (stockRaw != null && !stockRaw.isBlank()) {
            try {
                stock = Integer.parseInt(stockRaw.replaceAll("[^0-9]", ""));
            } catch (Exception e) {
                throw new IllegalArgumentException("invalid stockQuantity: " + stockRaw);
            }
        }

        // specifications field is optional; append to description if present
        String specs = getString(map, "specifications");
        if ((description == null || description.isBlank()) && specs != null) {
            description = specs;
        } else if (specs != null && !specs.isBlank()) {
            description = (description == null ? "" : description + "\n") + "Specifications:\n" + specs;
        }

        Product p = new Product();
        p.setName(name.trim());
        p.setDescription(description == null ? null : description.trim());
        p.setCategory(category == null ? null : category.trim());
        if (price != null) p.setPrice(price);
        p.setImageUrl(imageUrl == null ? null : imageUrl.trim());
        p.setStockQuantity(stock);
        p.setAvailable(true);

        return p;
    }

    private String getString(Map<String, ?> map, String key) {
        Object v = map.get(key);
        if (v == null) {
            // try lowercase variant
            v = map.get(key.toLowerCase());
        }
        return v == null ? null : v.toString();
    }
}
