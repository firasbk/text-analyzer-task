# Text Analyzer (Spring Boot)

Professional Spring Boot REST API that analyzes a sentence for **vowels** or **consonants** and returns letter frequencies.

## Features
- Clean architecture (Controller → Service → Model)
- Modern Java records for DTOs
- Validation with `@NotBlank` + regex for allowed types
- **Global `@ControllerAdvice`** returning clean, consistent JSON error payloads
- Unit tests for the service
- WebMvc tests for controller + exception handling
- Ready for Angular/Vite frontend (`/api/analyze`)

## API
`POST /api/analyze`  
Request:
```json
{ "type": "vowels | consonants", "sentence": "This is" }
```

Response:
```json
{
  "type": "vowels",
  "frequencies": { "i": 2 }
}
```

## Error shape
```json
{
  "timestamp": "2025-08-31T12:34:56.789Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/analyze",
  "validation": { "type": "type must be 'vowels' or 'consonants'" }
}
```

## Run
```bash
./mvnw spring-boot:run
# or
mvn spring-boot:run
```

## Test
```bash
mvn test
```
