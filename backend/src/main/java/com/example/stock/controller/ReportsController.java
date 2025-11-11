package com.example.stock.controller;

import com.example.stock.model.Product;
import com.example.stock.model.RawMaterial;
import com.example.stock.repository.ProductRepository;
import com.example.stock.repository.RawMaterialRepository;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin
public class ReportsController {

    private final ProductRepository productRepo;
    private final RawMaterialRepository rawRepo;

    public ReportsController(ProductRepository productRepo, RawMaterialRepository rawRepo) {
        this.productRepo = productRepo; this.rawRepo = rawRepo;
    }

    @GetMapping("/summary")
    public Summary summary(){
        List<Product> products = productRepo.findAll();
        List<RawMaterial> raws = rawRepo.findAll();
        return new Summary(products, raws);
    }

    @GetMapping("/export/csv")
    public ResponseEntity<byte[]> exportCsv(){
        StringBuilder sb = new StringBuilder();
        sb.append("Type,Name,Quantity,Unit\n");
        for (Product p : productRepo.findAll()) {
            sb.append("Product,", p.getName(), ",", p.getQuantity(), ",", p.getUnit(), "\n");
        }
        for (RawMaterial r : rawRepo.findAll()) {
            sb.append("RawMaterial,", r.getName(), ",", r.getQuantity(), ",", r.getUnit(), "\n");
        }
        byte[] bytes = sb.toString().getBytes(StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=stock_summary.csv")
                .contentType(MediaType.TEXT_PLAIN)
                .body(bytes);
    }

    public static class Summary {
        public final List<Product> products;
        public final List<RawMaterial> raws;
        public Summary(List<Product> products, List<RawMaterial> raws){ this.products = products; this.raws = raws; }
    }
}
