package com.shenova.one.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/health")
@CrossOrigin(origins = "*")
public class HealthController {

    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/journal")
    public ResponseEntity<?> submitJournal(@RequestBody Map<String, String> request) {
        String journalText = request.get("journalText");

        try {
            String fastapiUrl = "http://localhost:8000/api/ai/health/check";
            Map<String, Object> aiResponse = restTemplate.postForObject(fastapiUrl, request, Map.class);
            if (aiResponse != null) {
                return ResponseEntity.ok(aiResponse);
            }
        } catch (Exception e) {
            // Local fallback
            Map<String, Object> fallback = new HashMap<>();
            fallback.put("stressLevel", 45);
            fallback.put("workLifeBalance", 75);
            fallback.put("burnoutRisk", "Medium");
            fallback.put("meditationRecommendations", List.of("10-min Calming Breathwork", "Body Scan Mindfulness"));
            fallback.put("habitTips", List.of(
                "Take 10-minute active stretch breaks every 2 hours.",
                "Dedicate 1 hour before sleep away from all digital screens."
            ));
            return ResponseEntity.ok(fallback);
        }

        return ResponseEntity.ok(Map.of("error", "Failed to analyze journal logs."));
    }
}
