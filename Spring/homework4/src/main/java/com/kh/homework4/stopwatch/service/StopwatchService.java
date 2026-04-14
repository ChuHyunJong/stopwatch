package com.kh.homework4.stopwatch.service;

import com.kh.homework4.stopwatch.dto.request.StopwatchRequestDto;
import com.kh.homework4.stopwatch.dto.response.StopwatchResponseDto;
import com.kh.homework4.stopwatch.entity.StopwatchEntity;
import com.kh.homework4.stopwatch.repository.StopwatchRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
@Slf4j
public class StopwatchService {

    private final StopwatchRepository stopwatchRepository;

    @Transactional
    public StopwatchResponseDto save(StopwatchRequestDto requestDto) {
        StopwatchEntity entity = requestDto.toEntity();
        stopwatchRepository.save(entity);
        return StopwatchResponseDto.from(entity);
    }

    public List<StopwatchResponseDto> findAll() {
        return stopwatchRepository.findAllByDelYnOrderByIdDesc("N")
                .stream()
                .map(StopwatchResponseDto::from)
                .toList();
    }

    public StopwatchResponseDto findById(Long id) {
        StopwatchEntity entity = stopwatchRepository.findByIdAndDelYn(id, "N");
        return StopwatchResponseDto.from(entity);
    }

    @Transactional
    public void deleteById(Long id) {
        StopwatchEntity entity = stopwatchRepository.findByIdAndDelYn(id, "N");
        entity.delete();
    }
}