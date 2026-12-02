package com.exam.onlineexam.service;

import com.exam.onlineexam.entity.Student;
import com.exam.onlineexam.repository.StudentRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Student Registration
    public Student registerStudent(Student student) {

        if (studentRepository.existsByEmail(student.getEmail())) {

            throw new RuntimeException(
                    "Email already registered. Please login."
            );
        }

        // Encrypt password before saving
        String encryptedPassword =
                passwordEncoder.encode(student.getPassword());

        student.setPassword(encryptedPassword);

        return studentRepository.save(student);
    }

    // Student Login
    public Student loginStudent(String email, String password) {

        Optional<Student> student =
                studentRepository.findByEmail(email);

        if (student.isPresent()) {

            Student existingStudent = student.get();

            // Check BCrypt password
            if (passwordEncoder.matches(
                    password,
                    existingStudent.getPassword())) {

                return existingStudent;
            }

            /*
             * If this is an old account with a plain-text password,
             * convert it to BCrypt automatically.
             */
            if (existingStudent.getPassword().equals(password)) {

                String encryptedPassword =
                        passwordEncoder.encode(password);

                existingStudent.setPassword(encryptedPassword);

                studentRepository.save(existingStudent);

                return existingStudent;
            }
        }

        return null;
    }

    // Get Student By ID
    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    // Get All Students - Admin Panel
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
}