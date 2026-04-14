package com.kh.homework4.stopwatch.dto.response;

import com.kh.homework4.stopwatch.entity.StopwatchEntity;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class StopwatchResponseDto {

    private Long id;
    private String recordTime;
    private LocalDateTime createdAt;

    public static StopwatchResponseDto from(StopwatchEntity entity) {
        return StopwatchResponseDto.builder()
                .id(entity.getId())
                .recordTime(entity.getRecordTime())
                .createdAt(entity.getCreatedAt())
                .build();
    }
}