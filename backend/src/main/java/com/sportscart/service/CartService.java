package com.sportscart.service;

import com.sportscart.dto.CartItemDTO;
import com.sportscart.entity.CartItem;
import com.sportscart.entity.Product;
import com.sportscart.entity.User;
import com.sportscart.repository.CartItemRepository;
import com.sportscart.repository.ProductRepository;
import com.sportscart.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(CartItemRepository cartItemRepository, ProductRepository productRepository, UserRepository userRepository) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    public List<CartItem> getCart(String email) {
        User user = getUser(email);
        return cartItemRepository.findByUserId(user.getId());
    }

    public CartItem addToCart(String email, CartItemDTO dto) {
        User user = getUser(email);
        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        if (product.getStock() < dto.getQuantity()) {
            throw new RuntimeException("Stock insuficiente");
        }
        CartItem item = cartItemRepository.findByUserIdAndProductId(user.getId(), product.getId())
                .orElse(new CartItem());
        if (item.getId() == null) {
            item.setUser(user);
            item.setProduct(product);
            item.setQuantity(dto.getQuantity());
        } else {
            item.setQuantity(item.getQuantity() + dto.getQuantity());
        }
        return cartItemRepository.save(item);
    }

    public void removeFromCart(String email, Long productId) {
        User user = getUser(email);
        cartItemRepository.deleteByUserIdAndProductId(user.getId(), productId);
    }

    public void clearCart(String email) {
        User user = getUser(email);
        List<CartItem> items = cartItemRepository.findByUserId(user.getId());
        cartItemRepository.deleteAll(items);
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
    }
}
