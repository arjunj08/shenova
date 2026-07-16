package com.shenova.one.websocket;

import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

public class ChatWebSocketHandler extends TextWebSocketHandler {

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        String payload = message.getPayload();
        
        // Simple chat logic: echo back with Nova persona responses
        String response = getNovaResponse(payload);
        
        // Simulate minor thinking latency
        Thread.sleep(500);
        
        session.sendMessage(new TextMessage(response));
    }

    private String getNovaResponse(String prompt) {
        String promptLower = prompt.toLowerCase();
        
        if (promptLower.contains("hello") || promptLower.contains("hi ")) {
            return "Hello! I am Nova, your SHENova AI Companion. How can I help you learn, earn, or grow today?";
        }
        if (promptLower.contains("career") || promptLower.contains("job")) {
            return "I can help you audit your resume or simulate a technical interview! Type '/interview' or click the Career Coach module.";
        }
        if (promptLower.contains("business") || promptLower.contains("pitch")) {
            return "Let's validate your startup idea! Head over to the Entrepreneurship Hub to construct your Business Model Canvas.";
        }
        if (promptLower.contains("scholarship") || promptLower.contains("grant")) {
            return "There are active schemes from Google, Meta, and the Global Women Founders Fund. Go to the Scholarship Engine to run predictions!";
        }
        if (promptLower.contains("help") || promptLower.contains("how to")) {
            return "You can navigate between modules like Safe Travel, Leadership Lab, Onboarding DNA, or just chat with me here.";
        }
        
        return "That sounds interesting. I have updated your Opportunity DNA profile and recommend matching this goal with a mentor in our Networking Hub.";
    }
}
