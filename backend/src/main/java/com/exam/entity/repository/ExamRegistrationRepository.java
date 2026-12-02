package com.exam.onlineexam.repository;

import com.exam.onlineexam.entity.ExamRegistration;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExamRegistrationRepository
        extends JpaRepository<ExamRegistration, Long> {

    List<ExamRegistration> findByStudentId(Long studentId);

    boolean existsByStudentIdAndExamId(
            Long studentId,
            Long examId
    );
}