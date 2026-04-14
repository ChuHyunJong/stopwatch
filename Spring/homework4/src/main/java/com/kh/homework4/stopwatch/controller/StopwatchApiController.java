package com.kh.homework4.stopwatch.controller;

import com.kh.homework4.stopwatch.dto.request.StopwatchRequestDto;
import com.kh.homework4.stopwatch.dto.response.StopwatchResponseDto;
import com.kh.homework4.stopwatch.service.StopwatchService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stopwatch")
@RequiredArgsConstructor
@CrossOrigin
public class StopwatchApiController {

    private final StopwatchService stopwatchService;

    @PostMapping
    public ResponseEntity<StopwatchResponseDto> save(@RequestBody StopwatchRequestDto requestDto) {
        StopwatchResponseDto responseDto = stopwatchService.save(requestDto);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(responseDto);
    }

    @GetMapping
    public ResponseEntity<List<StopwatchResponseDto>> findAll() {
        List<StopwatchResponseDto> voList = stopwatchService.findAll();
        return ResponseEntity.status(HttpStatus.OK)
                .body(voList);
    }

    @GetMapping("{id}")
    public ResponseEntity<StopwatchResponseDto> findById(@PathVariable Long id) {
        StopwatchResponseDto responseDto = stopwatchService.findById(id);
        return ResponseEntity.status(HttpStatus.OK)
                .body(responseDto);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<Object> deleteById(@PathVariable Long id) {
        stopwatchService.deleteById(id);
        return ResponseEntity
                .status(HttpStatus.NO_CONTENT)
                .build();
    }
}