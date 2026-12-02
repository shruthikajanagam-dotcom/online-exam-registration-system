package com.exam.onlineexam.service;

import com.exam.onlineexam.entity.Exam;
import com.exam.onlineexam.repository.ExamRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExamService {

    private final ExamRepository examRepository;


    // Constructor
    public ExamService(ExamRepository examRepository) {

        this.examRepository = examRepository;

    }


    // ==========================================
    // GET ALL EXAMS
    // ==========================================

    public List<Exam> getAllExams() {

        return examRepository.findAll();

    }


    // ==========================================
    // ADD EXAM
    // ==========================================

    public Exam addExam(Exam exam) {

        return examRepository.save(exam);

    }


    // ==========================================
    // GET EXAM BY ID
    // ==========================================

    public Exam getExamById(Long id) {

        return examRepository.findById(id).orElse(null);

    }


    // ==========================================
    // DELETE EXAM
    // ==========================================

    public void deleteExam(Long id) {

        examRepository.deleteById(id);

    }
}