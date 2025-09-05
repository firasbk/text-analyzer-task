package com.example.analyzer.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum AnalysisType {
    VOWELS("vowels"),
    CONSONANTS("consonants");
    private String value;

    private AnalysisType(String value) {
        this.value = value;
    }
    @JsonValue
    public String getValue() {
        return this.value;
    }

    @JsonCreator  // This handles deserialization from JSON
    public static AnalysisType fromValue(String value) {
        for (AnalysisType analysisType : AnalysisType.values()) {
            if (analysisType.value.equals(value)) {
                return analysisType;
            }
        }
        throw new IllegalArgumentException("Unknown Analysis Type: " + value);
    }
}

