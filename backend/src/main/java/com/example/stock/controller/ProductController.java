package com.example.stock.controller;

import com.example.stock.model.Product;
import com.example.stock.repository.ProductRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin
public class ProductController {
    private final ProductRepository repo;
    public ProductController(ProductRepository repo){this.repo = repo;}
    @GetMapping
    public List<Product> all(){ return repo.findAll(); }
    @PostMapping
    public Product create(@RequestBody Product p){ return repo.save(p); }
}
