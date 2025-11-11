package com.example.stock;

import com.example.stock.model.Category;
import com.example.stock.model.Product;
import com.example.stock.model.RawMaterial;
import com.example.stock.model.User;
import com.example.stock.repository.CategoryRepository;
import com.example.stock.repository.ProductRepository;
import com.example.stock.repository.RawMaterialRepository;
import com.example.stock.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner init(UserRepository userRepo, PasswordEncoder encoder, CategoryRepository catRepo, ProductRepository productRepo, RawMaterialRepository rawRepo){
        return args -> {
            if (userRepo.findByUsername("admin").isEmpty()) {
                User u = new User();
                u.setUsername("admin");
                u.setPassword(encoder.encode("admin123"));
                u.setRole("ROLE_ADMIN");
                userRepo.save(u);
            }
            if (catRepo.count() == 0) {
                Category c = new Category();
                c.setName("Default");
                catRepo.save(c);
                Product p = new Product();
                p.setName("Ürün A");
                p.setQuantity(10.0);
                p.setUnit("pcs");
                p.setCategory(c);
                productRepo.save(p);
                RawMaterial r = new RawMaterial();
                r.setName("Hammadde X");
                r.setQuantity(100.0);
                r.setUnit("kg");
                rawRepo.save(r);
            }
        };
    }
}
