package com.example.stock.controller;

import com.example.stock.model.Category;
import com.example.stock.repository.CategoryRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin
public class CategoryController {
    private final CategoryRepository repo;
    public CategoryController(CategoryRepository repo){this.repo = repo;}
    @GetMapping public List<Category> all(){ return repo.findAll(); }
    @PostMapping public Category create(@RequestBody Category c){ return repo.save(c); }
}
