package com.example.stock.controller;

import com.example.stock.model.RawMaterial;
import com.example.stock.repository.RawMaterialRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/raws")
@CrossOrigin
public class RawMaterialController {
    private final RawMaterialRepository repo;
    public RawMaterialController(RawMaterialRepository repo){this.repo = repo;}
    @GetMapping public List<RawMaterial> all(){ return repo.findAll(); }
    @PostMapping public RawMaterial create(@RequestBody RawMaterial r){ return repo.save(r); }
}
