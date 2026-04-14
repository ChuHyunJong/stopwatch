package com.kh.homework4.stopwatch.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "STOPWATCH")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
@Builder
public class StopwatchEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "stopwatch_seq_gen")
    @SequenceGenerator(name = "stopwatch_seq_gen", sequenceName = "SEQ_STOPWATCH", allocationSize = 1)
    private Long id;

    @Column(name = "RECORD_TIME", nullable = false, length = 20)
    private String recordTime;

    @Column(name = "CREATED_AT", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "DEL_YN", nullable = false, length = 1)
    private String delYn;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        this.delYn = "N";
    }

    public void delete() {
        this.delYn = "Y";
    }
}