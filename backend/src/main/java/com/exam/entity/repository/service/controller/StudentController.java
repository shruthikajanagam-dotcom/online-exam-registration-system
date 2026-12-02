package com.exam.onlineexam.controller;

import com.exam.onlineexam.dto.StudentResponse;
import com.exam.onlineexam.entity.Student;
import com.exam.onlineexam.service.StudentService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // Student Registration
    @PostMapping("/register")
    public ResponseEntity<?> registerStudent(
            @RequestBody Student student) {

        try {

            Student savedStudent =
                    studentService.registerStudent(student);

            StudentResponse response =
                    new StudentResponse(
                            savedStudent.getId(),
                            savedStudent.getName(),
                            savedStudent.getEmail(),
                            savedStudent.getPhone(),
                            savedStudent.getCourse()
                    );

            return ResponseEntity.ok(response);

        } catch (RuntimeException e) {

            return ResponseEntity
                    .status(409)
                    .body(e.getMessage());
        }
    }

    // Student Login
    @PostMapping("/login")
    public ResponseEntity<?> loginStudent(
            @RequestBody Student loginStudent) {

        Student student =
                studentService.loginStudent(
                        loginStudent.getEmail(),
                        loginStudent.getPassword()
                );

        if (student != null) {

            StudentResponse response =
                    new StudentResponse(
                            student.getId(),
                            student.getName(),
                            student.getEmail(),
                            student.getPhone(),
                            student.getCourse()
                    );

            return ResponseEntity.ok(response);
        }

        return ResponseEntity
                .status(401)
                .body("Invalid email or password");
    }

    // Get All Students - Admin Panel
    @GetMapping
    public ResponseEntity<List<StudentResponse>> getAllStudents() {

        List<Student> students =
                studentService.getAllStudents();

        List<StudentResponse> responses =
                students.stream()
                        .map(student ->
                                new StudentResponse(
                                        student.getId(),
                                        student.getName(),
                                        student.getEmail(),
                                        student.getPhone(),
                                        student.getCourse()
                                )
                        )
                        .toList();

        return ResponseEntity.ok(responses);
    }

    // Get Student By ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(
            @PathVariable Long id) {

        Optional<Student> student =
                studentService.getStudentById(id);

        if (student.isPresent()) {

            Student existingStudent =
                    student.get();

            StudentResponse response =
                    new StudentResponse(
                            existingStudent.getId(),
                            existingStudent.getName(),
                            existingStudent.getEmail(),
                            existingStudent.getPhone(),
                            existingStudent.getCourse()
                    );

            return ResponseEntity.ok(response);
        }

        return ResponseEntity
                .notFound()
                .build();
    }
}