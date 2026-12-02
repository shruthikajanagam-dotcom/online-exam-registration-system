package com.exam.onlineexam.service;

import com.exam.onlineexam.entity.ExamRegistration;
import com.exam.onlineexam.repository.ExamRegistrationRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExamRegistrationService {

    private final ExamRegistrationRepository examRegistrationRepository;

    public ExamRegistrationService(
            ExamRegistrationRepository examRegistrationRepository) {

        this.examRegistrationRepository =
                examRegistrationRepository;
    }


    // ==========================================
    // REGISTER FOR EXAM
    // ==========================================

    public ExamRegistration registerForExam(
            ExamRegistration registration) {

        boolean alreadyRegistered =
                examRegistrationRepository
                        .existsByStudentIdAndExamId(
                                registration.getStudentId(),
                                registration.getExamId()
                        );

        if (alreadyRegistered) {

            throw new RuntimeException(
                    "You have already registered for this examination."
            );
        }

        return examRegistrationRepository.save(
                registration
        );
    }


    // ==========================================
    // GET STUDENT EXAMS
    // ==========================================

    public List<ExamRegistration> getStudentExams(
            Long studentId) {

        return examRegistrationRepository
                .findByStudentId(studentId);
    }


    // ==========================================
    // GET ALL REGISTRATIONS
    // ==========================================

    public List<ExamRegistration> getAllRegistrations() {

        return examRegistrationRepository.findAll();
    }


    // ==========================================
    // GET REGISTRATION BY ID
    // ==========================================

    public ExamRegistration getRegistrationById(
            Long id) {

        return examRegistrationRepository
                .findById(id)
                .orElse(null);
    }
}