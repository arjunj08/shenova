package com.shenova.one.controller;

import com.shenova.one.config.JwtUtils;
import com.shenova.one.model.User;
import com.shenova.one.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;
    private final JwtUtils jwtUtils;

    public AuthController(UserRepository userRepository, JwtUtils jwtUtils) {
        this.userRepository = userRepository;
        this.jwtUtils = jwtUtils;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody Map<String, String> request) {
        String name = request.get("name");
        String email = request.get("email");
        String password = request.get("password");

        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email is already in use."));
        }

        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(password); // In a production app, use password encoder
        user.setRole("USER");
        if (email.contains("admin")) {
            user.setRole("ADMIN");
        } else if (email.contains("mentor")) {
            user.setRole("MENTOR");
        }

        userRepository.save(user);

        String token = jwtUtils.generateToken(user.getEmail(), user.getRole());

        Map<String, Object> response = new HashMap<>();
        response.put("message", "User registered successfully");
        response.put("token", token);
        response.put("user", Map.of(
            "id", user.getId(),
            "name", user.getName(),
            "email", user.getEmail(),
            "role", user.getRole(),
            "onboardingCompleted", user.isOnboardingCompleted()
        ));

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String password = request.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty() || !userOpt.get().getPassword().equals(password)) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid email or password."));
        }

        User user = userOpt.get();

        // Simulate 2FA Requirement
        Map<String, Object> response = new HashMap<>();
        response.put("email", user.getEmail());
        response.put("require2FA", true);
        response.put("message", "2FA authentication code sent to registered contact.");

        return ResponseEntity.ok(response);
    }

    @PostMapping("/verify-2fa")
    public ResponseEntity<?> verify2FA(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String code = request.get("code"); // Expecting "123456" for demo or any 6 digits

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty() || code == null || code.length() != 6) {
            return ResponseEntity.status(400).body(Map.of("error", "Invalid 2FA verification code."));
        }

        User user = userOpt.get();
        String token = jwtUtils.generateToken(user.getEmail(), user.getRole());

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("user", Map.of(
            "id", user.getId(),
            "name", user.getName(),
            "email", user.getEmail(),
            "role", user.getRole(),
            "onboardingCompleted", user.isOnboardingCompleted()
        ));

        return ResponseEntity.ok(response);
    }
}
