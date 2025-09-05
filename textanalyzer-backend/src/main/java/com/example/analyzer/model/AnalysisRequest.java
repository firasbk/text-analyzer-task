package com.example.analyzer.model;

import jakarta.validation.constraints.NotBlank;

public record AnalysisRequest(
        // @NotBlank(message = "type is required")
        AnalysisType type,

        @NotBlank(message = "sentence is required")
        String sentence
) {}
