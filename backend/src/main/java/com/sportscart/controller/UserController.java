package com.sportscart.controller;

import com.sportscart.dto.UserProfileDTO;
import com.sportscart.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/profile")
    public ResponseEntity<UserProfileDTO> getProfile(Authentication auth) {
        return ResponseEntity.ok(userService.getProfile(auth.getName()));
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfileDTO> updateProfile(Authentication auth, @RequestBody UserProfileDTO dto) {
        return ResponseEntity.ok(userService.updateProfile(auth.getName(), dto));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(Authentication auth, @RequestBody Map<String, String> body) {
        String newPassword = body.get("newPassword");
        userService.resetPassword(auth.getName(), newPassword);
        return ResponseEntity.ok("Contraseña actualizada");
    }
}
