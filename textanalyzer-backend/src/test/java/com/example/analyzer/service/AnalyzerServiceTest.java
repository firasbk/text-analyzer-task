package com.example.analyzer.service;

import com.example.analyzer.model.AnalysisResult;
import com.example.analyzer.model.AnalysisType;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AnalyzerServiceTest {

    private final AnalyzerService service = new AnalyzerService();

    @Test
    void countsVowels() {
        AnalysisResult res = service.analyze(AnalysisType.VOWELS, "This is");
        assertEquals(2L, res.frequencies().get('i'));
        assertFalse(res.frequencies().containsKey('a'));
    }

    @Test
    void countsConsonants() {
        AnalysisResult res = service.analyze(AnalysisType.CONSONANTS, "This is");
        assertEquals(1L, res.frequencies().get('t'));
        assertEquals(1L, res.frequencies().get('h'));
        assertEquals(2L, res.frequencies().get('s'));
        assertFalse(res.frequencies().containsKey('i'));
    }
}
