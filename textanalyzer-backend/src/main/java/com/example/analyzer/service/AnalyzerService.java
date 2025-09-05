package com.example.analyzer.service;

import com.example.analyzer.model.AnalysisResult;
import com.example.analyzer.model.AnalysisType;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.function.Predicate;
import java.util.stream.Collectors;

@Service
public class AnalyzerService {

    private final Set<Character> VOWELS_SET = Set.of('a', 'e', 'i', 'o', 'u');
    private final Predicate<Character> IS_VOWELS = VOWELS_SET::contains;
    private final Predicate<Character> IS_CONSONANTS =  c -> !VOWELS_SET.contains(c);

    public AnalysisResult analyze(AnalysisType type, String sentence) {
       
    // Decide which predicate to use based on the type
       Predicate<Character> filter = switch (type) {
        case AnalysisType.VOWELS -> IS_VOWELS;
        case AnalysisType.CONSONANTS -> IS_CONSONANTS;
       };

        Map<Character, Long> frequencies = sentence.toLowerCase().chars()
                .mapToObj(c -> (char) c)
                .filter(Character::isLetter)
                .filter(filter)
                // collectors transfer from list to map
                .collect(Collectors.groupingBy(c -> c, LinkedHashMap::new, Collectors.counting()));

        return new AnalysisResult(type, frequencies);
    }
}
