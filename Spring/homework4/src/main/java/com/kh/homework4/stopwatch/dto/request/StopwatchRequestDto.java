package com.kh.homework4.stopwatch.dto.request;

import com.kh.homework4.stopwatch.entity.StopwatchEntity;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StopwatchRequestDto {

    private String recordTime;

    public StopwatchEntity toEntity() {
        return StopwatchEntity.builder()
                .recordTime(this.recordTime)
                .build();
    }
}