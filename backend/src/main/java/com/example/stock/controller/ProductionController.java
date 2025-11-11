package com.example.stock.controller;

import com.example.stock.model.ProductionRecord;
import com.example.stock.service.ProductionService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/produce")
@CrossOrigin
public class ProductionController {
    private final ProductionService service;
    public ProductionController(ProductionService service){this.service = service;}
    @PostMapping
    public ProductionRecord produce(@RequestParam Long productId, @RequestParam Double qty, @RequestBody Map<Long, Double> rawUsage){
        return service.produce(productId, qty, rawUsage);
    }
}
