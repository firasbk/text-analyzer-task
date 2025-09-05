package com.example.analyzer.exception;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.time.OffsetDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@ControllerAdvice
public class GlobalExceptionHandler {

    public record ErrorResponse(
            @JsonFormat(shape = JsonFormat.Shape.STRING)
            OffsetDateTime timestamp,
            int status,
            String error,
            String message,
            String path,
            Map<String, String> validation
    ) {}

    private ResponseEntity<ErrorResponse> build(HttpStatus status, String message, String path, Map<String, String> validation) {
        ErrorResponse body = new ErrorResponse(
                OffsetDateTime.now(),
                status.value(),
                status.getReasonPhrase(),
                message,
                path,
                validation == null || validation.isEmpty() ? null : validation
        );
        return ResponseEntity.status(status).body(body);
    }

    @ExceptionHandler(InvalidAnalysisTypeException.class)
    public ResponseEntity<ErrorResponse> handleInvalidType(InvalidAnalysisTypeException ex, HttpServletRequest req) {
        return build(HttpStatus.BAD_REQUEST, ex.getMessage(), req.getRequestURI(), null);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException ex, HttpServletRequest req) {
        Map<String, String> validation = new LinkedHashMap<>();
        for (FieldError fe : ex.getBindingResult().getFieldErrors()) {
            validation.put(fe.getField(), fe.getDefaultMessage());
        }
        String message = "Validation failed";
        return build(HttpStatus.BAD_REQUEST, message, req.getRequestURI(), validation);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponse> handleUnreadable(HttpMessageNotReadableException ex, HttpServletRequest req) {
         String message = ex.getMessage();
        // Check if it's an AnalysisType enum error
        if (message.contains("AnalysisType")) {
                return build(HttpStatus.BAD_REQUEST, "Invalid analysis type. Expected values: vowels, consonants", req.getRequestURI(), null);
        }
        return build(HttpStatus.BAD_REQUEST, "Malformed JSON request", req.getRequestURI(), null);
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ErrorResponse> handleMethodNotSupported(HttpRequestMethodNotSupportedException ex, HttpServletRequest req) {
        return build(HttpStatus.METHOD_NOT_ALLOWED, ex.getMessage(), req.getRequestURI(), null);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneric(Exception ex, HttpServletRequest req) {
        return build(HttpStatus.INTERNAL_SERVER_ERROR, "Internal server error", req.getRequestURI(), null);
    }
}
