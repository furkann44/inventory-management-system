package com.example.stock.service;

import com.example.stock.model.*;
import com.example.stock.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.Map;

@Service
public class ProductionService {

    private final ProductRepository productRepo;
    private final RawMaterialRepository rawRepo;
    private final ProductionRecordRepository recordRepo;

    public ProductionService(ProductRepository productRepo, RawMaterialRepository rawRepo, ProductionRecordRepository recordRepo) {
        this.productRepo = productRepo;
        this.rawRepo = rawRepo;
        this.recordRepo = recordRepo;
    }

    @Transactional
    public ProductionRecord produce(Long productId, Double qty, Map<Long, Double> rawMaterialUsage) {
        Product p = productRepo.findById(productId).orElseThrow();
        p.setQuantity((p.getQuantity() == null ? 0.0 : p.getQuantity()) + qty);
        productRepo.save(p);
        for (Map.Entry<Long, Double> e : rawMaterialUsage.entrySet()) {
            RawMaterial r = rawRepo.findById(e.getKey()).orElseThrow();
            r.setQuantity((r.getQuantity() == null ? 0.0 : r.getQuantity()) - e.getValue());
            rawRepo.save(r);
        }
        ProductionRecord rec = new ProductionRecord();
        rec.setProduct(p);
        rec.setProducedQuantity(qty);
        rec.setProducedAt(LocalDateTime.now());
        return recordRepo.save(rec);
    }
}
