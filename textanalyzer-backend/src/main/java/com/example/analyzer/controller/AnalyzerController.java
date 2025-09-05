package com.example.analyzer.controller;

import com.example.analyzer.model.AnalysisRequest;
import com.example.analyzer.model.AnalysisResult;
import com.example.analyzer.service.AnalyzerService;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(path = "/api/analyze", produces = MediaType.APPLICATION_JSON_VALUE)
public class AnalyzerController {

    private final AnalyzerService analyzerService;

    public AnalyzerController(AnalyzerService analyzerService) {
        this.analyzerService = analyzerService;
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<AnalysisResult> analyze(@Valid @RequestBody AnalysisRequest request) {
        AnalysisResult result = analyzerService.analyze(request.type(), request.sentence());
        return ResponseEntity.ok(result);
    }
}
