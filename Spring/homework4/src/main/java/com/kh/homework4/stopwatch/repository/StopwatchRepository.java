package com.kh.homework4.stopwatch.repository;

import com.kh.homework4.stopwatch.entity.StopwatchEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StopwatchRepository extends JpaRepository<StopwatchEntity, Long> {

    List<StopwatchEntity> findAllByDelYnOrderByIdDesc(String delYn);

    StopwatchEntity findByIdAndDelYn(Long id, String delYn);
}