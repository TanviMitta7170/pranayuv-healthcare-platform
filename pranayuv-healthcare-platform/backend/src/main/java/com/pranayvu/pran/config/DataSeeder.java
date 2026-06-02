package com.pranayvu.pran.config;

import com.pranayvu.pran.model.Product;
import com.pranayvu.pran.repo.ProductRepo;
import com.pranayvu.pran.config.CatalogImportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.io.File;
import java.math.BigDecimal;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * DataSeeder loads medical equipment product data on application startup.
 * Runs only if the products table is empty.
 * All products are from Pranayuv's B2B medical equipment catalog.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private ProductRepo productRepository;

    @Autowired
    private CatalogImportService catalogImportService;

    @Override
    public void run(String... args) throws Exception {
        // Only seed if no products exist
        if (productRepository.count() == 0) {
            // Attempt structured catalog import (CSV preferred, JSON fallback)
            List<Product> imported = catalogImportService.importProductsFromCatalog();
            if (imported == null || imported.isEmpty()) {
                // Fallback to the original static seed list
                seedProducts();
            } else {
                imported.forEach(productRepository::save);
                System.out.println("✅ Seeded " + imported.size() + " products from structured catalog (product-catalog)");
            }
        }
    }

    /**
     * Attempt to parse simple product entries from a PDF file.
     * This is intentionally conservative: it extracts text blocks and
     * creates products using the first line as name and a price regex if present.
     */
    private List<Product> tryParseProductsFromPdf(File pdfFile) {
        // PDF parsing removed — we now use structured CSV/JSON import via CatalogImportService.
        return List.of();
    }

    private void seedProducts() {
        // Product 1: ICU Five Function Motorized Bed
        Product p1 = new Product();
        p1.setName("Motorized ICU Five Function Bed");
        p1.setDescription("Advanced motorized ICU bed with electronic controls for height, back rest, foot rest, and knee rest adjustment. Features heavy-duty ABS panels with integrated collapsible side railings for patient safety. Ideal for intensive care units requiring multiple positional adjustments for patient comfort and clinical procedures.");
        p1.setBrand("Pranayuv Medical");
        p1.setPrice(new BigDecimal("145000.00"));
        p1.setCategory("ICU Beds");
        p1.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(6)));
        p1.setAvailable(true);
        p1.setStockQuantity(12);
        p1.setImageUrl("https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=400&fit=crop");
        productRepository.save(p1);

        // Product 2: Examination Couch
        Product p2 = new Product();
        p2.setName("Gynecology Examination Couch with Back Rest");
        p2.setDescription("Specialized gynecology examination couch with adjustable back rest, integrated foot step, and full mattress. Includes gynecology trolley for instrument organization. Designed for obstetric and gynecological examinations with optimal patient positioning.");
        p2.setBrand("Pranayuv Medical");
        p2.setPrice(new BigDecimal("28500.00"));
        p2.setCategory("Treatment Tables");
        p2.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(4)));
        p2.setAvailable(true);
        p2.setStockQuantity(8);
        p2.setImageUrl("https://images.unsplash.com/photo-1631217314830-4af75b1989ce?w=400&h=400&fit=crop");
        productRepository.save(p2);

        // Product 3: Crash Cart
        Product p3 = new Product();
        p3.setName("OT Deluxe Stainless Steel Crash Cart");
        p3.setDescription("Premium surgical grade stainless steel (304) crash cart with 100mm imported wheels for smooth mobility. Features dual-row internal bins for organized emergency medication and equipment storage. Includes complete container set for emergency response in operating theaters and critical care areas.");
        p3.setBrand("Pranayuv Medical");
        p3.setPrice(new BigDecimal("52000.00"));
        p3.setCategory("Mobile Equipment");
        p3.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(3)));
        p3.setAvailable(true);
        p3.setStockQuantity(6);
        p3.setImageUrl("https://images.unsplash.com/photo-1579154204601-01d149d00d00?w=400&h=400&fit=crop");
        productRepository.save(p3);

        // Product 4: Stretcher Trolley
        Product p4 = new Product();
        p4.setName("Folding Stainless Steel Stretcher Trolley");
        p4.setDescription("Full stainless steel (304 grade) folding stretcher trolley for patient transport and emergency response. Compact folding design for space-saving storage. Smooth-rolling wheels ensure safe and quiet patient transfer between departments and facilities. Essential for ambulance and hospital logistics.");
        p4.setBrand("Pranayuv Medical");
        p4.setPrice(new BigDecimal("18500.00"));
        p4.setCategory("Mobile Equipment");
        p4.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(5)));
        p4.setAvailable(true);
        p4.setStockQuantity(15);
        p4.setImageUrl("https://images.unsplash.com/photo-1580281657773-7a6c9f360e4b?w=400&h=400&fit=crop");
        productRepository.save(p4);

        // Product 5: IV Stand
        Product p5 = new Product();
        p5.setName("Stainless Steel IV Stand with Wheels");
        p5.setDescription("Durable stainless steel (304 grade) IV stand with smooth-rolling wheels for easy repositioning. Four-hook design for multiple IV line management. Adjustable height for different patient positions and clinical requirements. Ideal for hospital wards, emergency departments, and outpatient facilities.");
        p5.setBrand("Pranayuv Medical");
        p5.setPrice(new BigDecimal("8500.00"));
        p5.setCategory("Stools/IV Stands");
        p5.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(2)));
        p5.setAvailable(true);
        p5.setStockQuantity(25);
        p5.setImageUrl("https://images.unsplash.com/photo-1576091160603-112955e343e7?w=400&h=400&fit=crop");
        productRepository.save(p5);

        // Product 6: Monitor Trolley
        Product p6 = new Product();
        p6.setName("Stainless Steel Monitor Trolley with Electrical Sockets");
        p6.setDescription("Hospital-grade stainless steel monitor trolley with four integrated electrical sockets and 3-meter power cord. Four sturdy wheels with locking mechanisms for stable positioning. Designed for ECG, vital signs monitoring, and critical care equipment placement in ICU and operation theaters.");
        p6.setBrand("Pranayuv Medical");
        p6.setPrice(new BigDecimal("22000.00"));
        p6.setCategory("Mobile Equipment");
        p6.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(4)));
        p6.setAvailable(true);
        p6.setStockQuantity(10);
        p6.setImageUrl("https://images.unsplash.com/photo-1579154204601-01d149d00d00?w=400&h=400&fit=crop");
        productRepository.save(p6);

        // Product 7: Instrument Trolley
        Product p7 = new Product();
        p7.setName("Three Shelf Stainless Steel Instrument Trolley");
        p7.setDescription("Surgical-grade stainless steel (304) instrument trolley with three removable shelves for organized storage of medical instruments and supplies. Each shelf supports significant weight for bulky equipment. Perfect for surgical suites, sterile processing departments, and clinical workstations requiring organized instrument access.");
        p7.setBrand("Pranayuv Medical");
        p7.setPrice(new BigDecimal("16000.00"));
        p7.setCategory("Treatment Tables");
        p7.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(3)));
        p7.setAvailable(true);
        p7.setStockQuantity(12);
        p7.setImageUrl("https://images.unsplash.com/photo-1631217314830-4af75b1989ce?w=400&h=400&fit=crop");
        productRepository.save(p7);

        // Product 8: Fowler Hospital Bed
        Product p8 = new Product();
        p8.setName("Fowler Two Function Hospital Bed with ABS Panel");
        p8.setDescription("General-purpose hospital bed with Fowler positioning capability, dual manual controls for back rest and bed height adjustment. ABS side railings with collapsible mechanism for patient safety and caregiver access. Includes hospital-grade mattress for general ward and semi-private room use.");
        p8.setBrand("Pranayuv Medical");
        p8.setPrice(new BigDecimal("32000.00"));
        p8.setCategory("Hospital Beds");
        p8.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(5)));
        p8.setAvailable(true);
        p8.setStockQuantity(20);
        p8.setImageUrl("https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=400&fit=crop");
        productRepository.save(p8);

        // Product 9: ECG Trolley
        Product p9 = new Product();
        p9.setName("ECG Trolley Stainless Steel with Imported Wheels");
        p9.setDescription("Dedicated electrocardiograph trolley with stainless steel construction and premium 75mm imported wheels for smooth movement. Accommodates standard ECG machines and cable management. Four-wheel design with locking brakes ensures stable operation during patient monitoring in cardiology departments.");
        p9.setBrand("Pranayuv Medical");
        p9.setPrice(new BigDecimal("11500.00"));
        p9.setCategory("Mobile Equipment");
        p9.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(2)));
        p9.setAvailable(true);
        p9.setStockQuantity(8);
        p9.setImageUrl("https://images.unsplash.com/photo-1579154204601-01d149d00d00?w=400&h=400&fit=crop");
        productRepository.save(p9);

        // Product 10: Bedside Locker
        Product p10 = new Product();
        p10.setName("Bedside Locker Deluxe with Stainless Steel Top");
        p10.setDescription("Patient bedside storage locker with durable stainless steel (304 grade) top surface for easy cleaning and disinfection. Features lockable drawer for secure personal item storage. Designed for hospital rooms, nursing homes, and long-term care facilities with daily infection control protocols.");
        p10.setBrand("Pranayuv Medical");
        p10.setPrice(new BigDecimal("6500.00"));
        p10.setCategory("Storage");
        p10.setReleaseDate(java.sql.Date.valueOf(LocalDate.now().minusMonths(4)));
        p10.setAvailable(true);
        p10.setStockQuantity(30);
        p10.setImageUrl("https://images.unsplash.com/photo-1560080876-1a5e97b46831?w=400&h=400&fit=crop");
        productRepository.save(p10);

        System.out.println("✅ Medical equipment product catalog seeded successfully!");
        System.out.println("   Seeded 10 products from Pranayuv's B2B healthcare equipment catalog");
        System.out.println("   Categories: ICU Beds, Hospital Beds, Treatment Tables, Mobile Equipment, Storage");
    }
}
