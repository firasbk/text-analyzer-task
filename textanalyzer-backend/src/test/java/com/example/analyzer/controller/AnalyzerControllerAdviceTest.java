package com.example.analyzer.controller;

import com.example.analyzer.exception.GlobalExceptionHandler;
import com.example.analyzer.exception.InvalidAnalysisTypeException;
import com.example.analyzer.model.AnalysisResult;
import com.example.analyzer.model.AnalysisType;
import com.example.analyzer.service.AnalyzerService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;
import org.springframework.boot.autoconfigure.security.servlet.SecurityFilterAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Import;
import org.springframework.context.annotation.Bean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(
        controllers = AnalyzerController.class,
        excludeAutoConfiguration = {
                SecurityAutoConfiguration.class,
                SecurityFilterAutoConfiguration.class
        }
)
@AutoConfigureMockMvc(addFilters = false)
@Import(GlobalExceptionHandler.class) // ensure @ControllerAdvice is loaded in the slice
class AnalyzerControllerAdviceTest {

    @Autowired
    private MockMvc mockMvc;

    // Simple stub controls for AnalyzerService behavior in tests
    private static volatile RuntimeException nextException;
    private static volatile AnalysisResult nextResult;

    @TestConfiguration
    static class StubConfig {
        @Bean
        AnalyzerService analyzerService() {
            return new AnalyzerService() {
                @Override
                public AnalysisResult analyze(AnalysisType type, String sentence) {
                    if (nextException != null) {
                        RuntimeException e = nextException;
                        nextException = null; // reset after use
                        throw e;
                    }
                    if (nextResult != null) {
                        AnalysisResult r = nextResult;
                        nextResult = null; // reset after use
                        return r;
                    }
                    // default no-op result
                    return new AnalysisResult(type, Map.of());
                }
            };
        }
    }

    @Test
    void returnsBadRequestForValidationError_InvalidType() throws Exception {
        String body = "{ \"type\": \"foo\", \"sentence\": \"abc\" }";

        mockMvc.perform(post("/api/analyze")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", is("Invalid analysis type. Expected values: vowels, consonants")));
    }

    @Test
    void returnsBadRequestForServiceInvalidTypeException() throws Exception {
        nextException = new InvalidAnalysisTypeException("oops");

        String body = "{ \"type\": \"vowels\", \"sentence\": \"abc\" }";

        mockMvc.perform(post("/api/analyze")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", containsString("Invalid analysis type")));
    }

    @Test
    void returnsOkForValidRequest() throws Exception {
        nextResult = new AnalysisResult(AnalysisType.VOWELS, Map.of('i', 2L));

        String body = "{ \"type\": \"vowels\", \"sentence\": \"this is\" }";

        mockMvc.perform(post("/api/analyze")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.type", is("vowels")))
                .andExpect(jsonPath("$.frequencies.i", is(2)));
    }
}
