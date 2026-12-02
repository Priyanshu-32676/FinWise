
package com.finwise.backend.ai;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final GeminiService geminiService;

    public AiController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping("/chat")
    public ResponseEntity<AiChatResponse> chat(
            @Valid @RequestBody AiChatRequest request) {

        if (request.getHistory() != null &&
                request.getHistory().stream()
                        .anyMatch(message -> !message.isValidRole())) {
            return ResponseEntity.badRequest().build();
        }

        String answer = geminiService.generateResponse(
                request.getQuestion(),
                request.getHistory()
        );

        return ResponseEntity.ok(new AiChatResponse(answer));
    }
}
