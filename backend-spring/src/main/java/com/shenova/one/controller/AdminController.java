package com.shenova.one.controller;

import com.shenova.one.model.User;
import com.shenova.one.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    private final UserRepository userRepository;

    public AdminController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        List<User> users = userRepository.findAll();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/logs")
    public ResponseEntity<?> getSystemLogs() {
        List<Map<String, String>> logs = new ArrayList<>();
        logs.add(Map.of("timestamp", new Date().toString(), "level", "INFO", "message", "User login requested via 2FA."));
        logs.add(Map.of("timestamp", new Date().toString(), "level", "INFO", "message", "Opportunity acceptance probability evaluated."));
        logs.add(Map.of("timestamp", new Date().toString(), "level", "WARN", "message", "FastAPI Python backend connection unavailable - using Spring Boot fallback algorithms."));
        return ResponseEntity.ok(logs);
    }

    @PostMapping("/approve-mentor")
    public ResponseEntity<?> approveMentor(@RequestBody Map<String, Object> request) {
        Long userId = Long.valueOf(request.get("userId").toString());
        Optional<User> userOpt = userRepository.findById(userId);

        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setRole("MENTOR");
            userRepository.save(user);
            return ResponseEntity.ok(Map.of("message", "User role approved to MENTOR successfully.", "user", user));
        }

        return ResponseEntity.status(404).body(Map.of("error", "Target user profile not found."));
    }
}
