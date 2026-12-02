
package com.finwise.backend.ai;

import java.util.List;

import org.springframework.stereotype.Service;

import com.google.genai.Chat;
import com.google.genai.Client;
import com.google.genai.types.Content;
import com.google.genai.types.GenerateContentConfig;
import com.google.genai.types.GenerateContentResponse;
import com.google.genai.types.Part;

@Service
public class GeminiService {

    private final Client client;

    private static final String MODEL_NAME = "gemini-3.5-flash-lite";

    private static final String SYSTEM_INSTRUCTION = """
        You are FinWise AI, a friendly and intelligent personal
        finance assistant.

        Answer general questions clearly and helpfully.
        Explain financial concepts in simple language.
        Help users understand budgeting, saving and expenses.
        Remember the context provided in the current conversation.
        Never invent a user's financial information.
        If personal financial data is unavailable, clearly explain that.
        Never claim to perform financial transactions.
        Never present investment returns as guaranteed.

        Use practical examples and clear formatting.
        Be friendly, concise and professional.
        """;

    public GeminiService() {
        String apiKey = System.getenv("GEMINI_API_KEY");

        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException(
                    "GEMINI_API_KEY environment variable is missing."
            );
        }

        this.client = Client.builder()
                .apiKey(apiKey)
                .build();
    }

    public String generateResponse(
            String question,
            List<AiChatMessage> history) {

        List<Content> conversationHistory = history.stream()
                .map(message -> Content.builder()
                        .role(message.getRole())
                        .parts(List.of(Part.fromText(message.getContent())))
                        .build())
                .toList();

        Content systemInstruction = Content.fromParts(
                Part.fromText(SYSTEM_INSTRUCTION));

        GenerateContentConfig config = GenerateContentConfig.builder()
                .systemInstruction(systemInstruction)
                .maxOutputTokens(1024)
                .build();

        Chat chat = client.chats.create(
                MODEL_NAME,
                config,
                conversationHistory
        );

        GenerateContentResponse response = chat.sendMessage(question);

        String answer = response.text();

        if (answer == null || answer.isBlank()) {
            throw new IllegalStateException(
                    "Gemini returned an empty response.");
        }

        return answer;
    }
}
