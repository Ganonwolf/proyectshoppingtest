package com.sportscart.service;

import com.sportscart.dto.OrderItemDTO;
import com.sportscart.dto.OrderRequest;
import com.sportscart.entity.*;
import com.sportscart.repository.OrderRepository;
import com.sportscart.repository.ProductRepository;
import com.sportscart.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final CartService cartService;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository,
                        UserRepository userRepository, CartService cartService) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.cartService = cartService;
    }

    public List<Order> getUserOrders(String email) {
        User user = getUser(email);
        return orderRepository.findByUserId(user.getId());
    }

    public Order getOrderById(Long orderId, String email) {
        User user = getUser(email);
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Orden no encontrada"));
        if (!order.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("No autorizado");
        }
        return order;
    }

    @Transactional
    public Order createOrder(String email, OrderRequest request) {
        User user = getUser(email);
        Order order = new Order();
        order.setUser(user);
        order.setShippingAddress(request.getShippingAddress());
        order.setOrderNumber(UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        order.setStatus(OrderStatus.PENDING);

        List<OrderItem> items = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemDTO dto : request.getItems()) {
            Product product = productRepository.findById(dto.getProductId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
            if (product.getStock() < dto.getQuantity()) {
                throw new RuntimeException("Stock insuficiente para " + product.getName());
            }
            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(dto.getQuantity());
            item.setUnitPrice(product.getPrice());
            items.add(item);
            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(dto.getQuantity())));
            product.setStock(product.getStock() - dto.getQuantity());
            productRepository.save(product);
        }

        order.setItems(items);
        order.setTotal(total);
        Order saved = orderRepository.save(order);
        cartService.clearCart(email);
        return saved;
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }
}
