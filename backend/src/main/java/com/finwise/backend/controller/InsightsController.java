package com.finwise.backend.controller;

import com.finwise.backend.dto.InsightsSummaryResponse;
import com.finwise.backend.service.InsightsService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/insights")
public class InsightsController {

    private final InsightsService insightsService;

    public InsightsController(InsightsService insightsService) {
        this.insightsService = insightsService;
    }

    @GetMapping("/summary")
    public InsightsSummaryResponse getSummary() {
        return insightsService.getSummary();
    }
}