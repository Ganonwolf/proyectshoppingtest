package com.sportscart.controller;

import com.sportscart.dto.CartItemDTO;
import com.sportscart.entity.CartItem;
import com.sportscart.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {
    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public ResponseEntity<List<CartItem>> getCart(Authentication auth) {
        return ResponseEntity.ok(cartService.getCart(auth.getName()));
    }

    @PostMapping
    public ResponseEntity<CartItem> addToCart(Authentication auth, @RequestBody CartItemDTO dto) {
        return ResponseEntity.ok(cartService.addToCart(auth.getName(), dto));
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<?> removeFromCart(Authentication auth, @PathVariable Long productId) {
        cartService.removeFromCart(auth.getName(), productId);
        return ResponseEntity.ok("Artículo eliminado del carrito");
    }
}
