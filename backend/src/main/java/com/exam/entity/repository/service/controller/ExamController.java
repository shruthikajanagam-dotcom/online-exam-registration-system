package com.exam.onlineexam.controller;

import com.exam.onlineexam.entity.Exam;
import com.exam.onlineexam.service.ExamService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exams")
@CrossOrigin(origins = "*")
public class ExamController {

    private final ExamService examService;


    // Constructor
    public ExamController(ExamService examService) {

        this.examService = examService;

    }


    // ==========================================
    // GET ALL EXAMS
    // ==========================================

    @GetMapping
    public ResponseEntity<List<Exam>> getAllExams() {

        List<Exam> exams = examService.getAllExams();

        return ResponseEntity.ok(exams);

    }


    // ==========================================
    // ADD EXAM
    // ==========================================

    @PostMapping
    public ResponseEntity<Exam> addExam(
            @RequestBody Exam exam) {

        Exam savedExam = examService.addExam(exam);

        return ResponseEntity.ok(savedExam);

    }


    // ==========================================
    // GET EXAM BY ID
    // ==========================================

    @GetMapping("/{id}")
    public ResponseEntity<Exam> getExamById(
            @PathVariable Long id) {

        Exam exam = examService.getExamById(id);

        if (exam != null) {

            return ResponseEntity.ok(exam);

        }

        return ResponseEntity.notFound().build();

    }


    // ==========================================
    // DELETE EXAM
    // ==========================================

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteExam(
            @PathVariable Long id) {

        examService.deleteExam(id);

        return ResponseEntity.ok(
                "Exam deleted successfully"
        );

    }
}