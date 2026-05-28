package com.sportscart.service;

import com.sportscart.entity.Product;
import com.sportscart.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
        seedProducts();
    }

    private void seedProducts() {
        if (productRepository.count() == 0) {
            productRepository.save(createProduct("Balón de Fútbol", "Balón oficial tamaño 5", new BigDecimal("27990"), 50, "https://via.placeholder.com/150?text=Balon"));
            productRepository.save(createProduct("Raqueta de Tenis", "Raqueta profesional carbono", new BigDecimal("84990"), 20, "https://via.placeholder.com/150?text=Raqueta"));
            productRepository.save(createProduct("Zapatillas Running", "Zapatillas deportivas ligeras", new BigDecimal("55990"), 35, "https://via.placeholder.com/150?text=Zapatillas"));
            productRepository.save(createProduct("Pesas 10kg", "Set de pesas ajustables", new BigDecimal("42990"), 15, "https://via.placeholder.com/150?text=Pesas"));
            productRepository.save(createProduct("Bicicleta MTB", "Bicicleta montaña 21 velocidades", new BigDecimal("279990"), 8, "https://via.placeholder.com/150?text=Bicicleta"));
            productRepository.save(createProduct("Guantes Boxeo", "Guantes entrenamiento 12oz", new BigDecimal("32990"), 25, "https://via.placeholder.com/150?text=Guantes"));
        }
    }

    private Product createProduct(String name, String desc, BigDecimal price, int stock, String image) {
        Product p = new Product();
        p.setName(name);
        p.setDescription(desc);
        p.setPrice(price);
        p.setStock(stock);
        p.setImageUrl(image);
        return p;
    }

    public List<Product> findAll() {
        return productRepository.findAll();
    }

    public Product findById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    public List<Product> search(String name) {
        return productRepository.findByNameContainingIgnoreCase(name);
    }
}
