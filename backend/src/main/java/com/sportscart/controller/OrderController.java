package com.sportscart.controller;

import com.sportscart.dto.OrderRequest;
import com.sportscart.entity.Order;
import com.sportscart.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping
    public ResponseEntity<List<Order>> getOrders(Authentication auth) {
        return ResponseEntity.ok(orderService.getUserOrders(auth.getName()));
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<Order> getOrder(Authentication auth, @PathVariable Long orderId) {
        return ResponseEntity.ok(orderService.getOrderById(orderId, auth.getName()));
    }

    @PostMapping
    public ResponseEntity<Order> createOrder(Authentication auth, @Valid @RequestBody OrderRequest request) {
        return ResponseEntity.ok(orderService.createOrder(auth.getName(), request));
    }
}
