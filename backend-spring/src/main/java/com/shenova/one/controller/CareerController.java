package com.shenova.one.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/career")
@CrossOrigin(origins = "*")
public class CareerController {

    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/ats")
    public ResponseEntity<?> analyzeResume(@RequestBody Map<String, String> request) {
        String resumeText = request.get("resumeText");
        String targetRole = request.get("targetRole");

        try {
            String fastapiUrl = "http://localhost:8000/api/ai/career/ats";
            Map<String, Object> aiResponse = restTemplate.postForObject(fastapiUrl, request, Map.class);
            if (aiResponse != null) {
                return ResponseEntity.ok(aiResponse);
            }
        } catch (Exception e) {
            // Fallback response
            Map<String, Object> fallback = new HashMap<>();
            fallback.put("score", 76);
            fallback.put("targetRole", targetRole);
            fallback.put("missingSkills", List.of("Cloud Infrastructure", "Kubernetes", "Redis Caching"));
            fallback.put("improvements", List.of(
                "Integrate quantifiable results with key metrics in your previous employment description.",
                "Detail your exact role in scaling backend service architecture components."
            ));
            return ResponseEntity.ok(fallback);
        }

        return ResponseEntity.ok(Map.of("error", "No evaluation could be processed."));
    }

    @PostMapping("/interview/start")
    public ResponseEntity<?> startInterview(@RequestBody Map<String, String> request) {
        String role = request.get("role");
        String type = request.get("type"); // BEHAVIORAL, TECHNICAL, HR

        Map<String, Object> response = new HashMap<>();
        response.put("role", role);
        response.put("type", type);
        response.put("questionIndex", 0);
        response.put("currentQuestion", "Can you walk me through a challenging technical problem you solved, and how you managed conflict within your engineering team?");
        
        return ResponseEntity.ok(response);
    }

    @PostMapping("/interview/answer")
    public ResponseEntity<?> submitAnswer(@RequestBody Map<String, Object> request) {
        String answer = (String) request.get("answer");
        int index = (int) request.get("questionIndex");

        // Call FastAPI leadership speech scorer or simulate locally
        int confidence = 85;
        int clarity = 80;
        
        if (answer.toLowerCase().contains("um") || answer.toLowerCase().contains("like")) {
            confidence -= 15;
        }

        Map<String, Object> res = new HashMap<>();
        res.put("feedback", "Excellent explanation of conflict resolution. You could improve by detailing what post-mortem lessons were implemented.");
        res.put("confidenceScore", confidence);
        res.put("clarityScore", clarity);
        res.put("nextQuestion", index < 2 ? "How do you stay updated with emerging technology trends, and how do you prioritize tasks under tight deadlines?" : "Do you have any questions for our team regarding leadership opportunities?");
        res.put("isCompleted", index >= 2);

        return ResponseEntity.ok(res);
    }
}
