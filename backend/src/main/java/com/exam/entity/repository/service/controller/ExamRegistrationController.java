package com.exam.onlineexam.controller;

import com.exam.onlineexam.entity.ExamRegistration;
import com.exam.onlineexam.service.ExamRegistrationService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "*")
public class ExamRegistrationController {

    private final ExamRegistrationService examRegistrationService;

    public ExamRegistrationController(
            ExamRegistrationService examRegistrationService) {

        this.examRegistrationService =
                examRegistrationService;
    }


    // ==========================================
    // REGISTER FOR EXAM
    // ==========================================

    @PostMapping
    public ResponseEntity<?> registerForExam(
            @RequestBody ExamRegistration registration) {

        try {

            ExamRegistration savedRegistration =
                    examRegistrationService
                            .registerForExam(registration);

            return ResponseEntity.ok(
                    savedRegistration
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .status(409)
                    .body(e.getMessage());
        }
    }


    // ==========================================
    // GET STUDENT EXAMS
    // ==========================================

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<ExamRegistration>>
            getStudentExams(
                    @PathVariable Long studentId) {

        List<ExamRegistration> registrations =
                examRegistrationService
                        .getStudentExams(studentId);

        return ResponseEntity.ok(registrations);
    }


    // ==========================================
    // GET ALL REGISTRATIONS
    // ==========================================

    @GetMapping
    public ResponseEntity<List<ExamRegistration>>
            getAllRegistrations() {

        List<ExamRegistration> registrations =
                examRegistrationService
                        .getAllRegistrations();

        return ResponseEntity.ok(registrations);
    }


    // ==========================================
    // GET REGISTRATION BY ID
    // ==========================================

    @GetMapping("/{id}")
    public ResponseEntity<ExamRegistration>
            getRegistrationById(
                    @PathVariable Long id) {

        ExamRegistration registration =
                examRegistrationService
                        .getRegistrationById(id);

        if (registration != null) {

            return ResponseEntity.ok(
                    registration
            );
        }

        return ResponseEntity
                .notFound()
                .build();
    }
}