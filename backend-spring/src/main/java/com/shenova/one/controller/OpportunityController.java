package com.shenova.one.controller;

import com.shenova.one.model.User;
import com.shenova.one.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@RestController
@RequestMapping("/api/opportunities")
@CrossOrigin(origins = "*")
public class OpportunityController {

    private final UserRepository userRepository;
    private final RestTemplate restTemplate = new RestTemplate();

    public OpportunityController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/onboarding")
    public ResponseEntity<?> submitOnboarding(@RequestBody Map<String, Object> profile) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Optional<User> userOpt = userRepository.findByEmail(email);
        
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("error", "Unauthorized user"));
        }

        User user = userOpt.get();
        user.setOnboardingCompleted(true);
        userRepository.save(user);

        // Try calling Python AI service
        try {
            String fastapiUrl = "http://localhost:8000/api/ai/onboarding";
            Map<String, Object> aiResponse = restTemplate.postForObject(fastapiUrl, profile, Map.class);
            if (aiResponse != null) {
                return ResponseEntity.ok(aiResponse);
            }
        } catch (Exception e) {
            // Fallback calculations in Spring Boot
            return ResponseEntity.ok(getFallbackDNA(profile));
        }

        return ResponseEntity.ok(getFallbackDNA(profile));
    }

    @GetMapping
    public ResponseEntity<?> getOpportunities() {
        // Return dummy opportunities list
        List<Map<String, Object>> list = new ArrayList<>();
        list.add(Map.of(
            "id", 1,
            "title", "Tech Women Scholarship 2026",
            "type", "SCHOLARSHIP",
            "provider", "Google Women Techmakers",
            "acceptanceProb", 85,
            "difficulty", "Medium",
            "deadline", "2026-09-30"
        ));
        list.add(Map.of(
            "id", 2,
            "title", "AI Research Fellowship",
            "type", "SCHOLARSHIP",
            "provider", "Meta AI Lab",
            "acceptanceProb", 62,
            "difficulty", "Hard",
            "deadline", "2026-10-15"
        ));
        list.add(Map.of(
            "id", 3,
            "title", "SheStarts Incubator Grant",
            "type", "GRANT",
            "provider", "Global Women Founders Fund",
            "acceptanceProb", 74,
            "difficulty", "Medium",
            "deadline", "2026-11-01"
        ));
        return ResponseEntity.ok(list);
    }

    @PostMapping("/predict")
    public ResponseEntity<?> predictAcceptance(@RequestBody Map<String, Object> request) {
        String title = (String) request.get("title");
        
        // Simulates acceptance scoring and details
        Map<String, Object> res = new HashMap<>();
        res.put("title", title);
        res.put("acceptanceProbability", 78);
        res.put("competitionLevel", "Moderate");
        res.put("preparationWeeksNeeded", 4);
        res.put("missingSkills", List.of("System Design Patterns", "Advanced Unit Testing"));
        res.put("actionPlan", List.of(
            "Week 1: Draft research proposal draft and get expert feedback.",
            "Week 2: Solve 5 coding challenges regarding the technology framework.",
            "Week 3: Organize letters of reference and documents.",
            "Week 4: Polish submission files and submit before the target date."
        ));
        
        return ResponseEntity.ok(res);
    }

    private Map<String, Object> getFallbackDNA(Map<String, Object> profile) {
        Map<String, Object> res = new HashMap<>();
        res.put("successScore", 82);
        res.put("growthIndex", 78);
        res.put("riskProfile", Map.of(
            "level", "Medium",
            "risks", List.of(
                Map.of("factor", "Skill Gap", "level", "Low", "description", "Lacking advanced backend/devops skills."),
                Map.of("factor", "Network Gap", "level", "Medium", "description", "Need more core business founder connections.")
            )
        ));
        res.put("dna", Map.of(
            "leadership", 75,
            "technical", 80,
            "innovation", 85,
            "resilience", 90,
            "growth", 80,
            "network", 70
        ));
        res.put("roadmap", List.of(
            Map.of(
                "phase", "Phase 1: Foundation (Months 1-3)",
                "title", "Upskill in Tech Stack",
                "tasks", List.of("Master core programming paradigms.", "Build initial responsive visual widgets."),
                "status", "In Progress"
            ),
            Map.of(
                "phase", "Phase 2: Launch (Months 4-6)",
                "title", "Network Development",
                "tasks", List.of("Connect with industry leaders on SHENova.", "Refine career mock interviews."),
                "status", "Upcoming"
            )
        ));
        return res;
    }
}
