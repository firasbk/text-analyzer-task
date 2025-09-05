package com.example.analyzer.model;

import java.util.Map;

public record AnalysisResult(
        AnalysisType type,
        Map<Character, Long> frequencies
) {}
