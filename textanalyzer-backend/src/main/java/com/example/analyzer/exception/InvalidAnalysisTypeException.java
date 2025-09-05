package com.example.analyzer.exception;

public class InvalidAnalysisTypeException extends RuntimeException {
    public InvalidAnalysisTypeException(String type) {
        super("Invalid analysis type: " + type + ". Expected 'vowels' or 'consonants'.");
    }
}
