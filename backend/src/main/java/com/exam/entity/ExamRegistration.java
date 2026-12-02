package com.exam.onlineexam.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class ExamRegistration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;

    private Long examId;

    private String studentName;

    private String studentEmail;

    private String examName;

    private String subject;

    private String registrationDate;
    private String semester;


    // Default constructor
    public ExamRegistration() {
    }


    // Get ID
    public Long getId() {
        return id;
    }

    // Set ID
    public void setId(Long id) {
        this.id = id;
    }


    // Get Student ID
    public Long getStudentId() {
        return studentId;
    }

    // Set Student ID
    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }


    // Get Exam ID
    public Long getExamId() {
        return examId;
    }

    // Set Exam ID
    public void setExamId(Long examId) {
        this.examId = examId;
    }


    // Get Student Name
    public String getStudentName() {
        return studentName;
    }

    // Set Student Name
    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }


    // Get Student Email
    public String getStudentEmail() {
        return studentEmail;
    }

    // Set Student Email
    public void setStudentEmail(String studentEmail) {
        this.studentEmail = studentEmail;
    }


    // Get Exam Name
    public String getExamName() {
        return examName;
    }

    // Set Exam Name
    public void setExamName(String examName) {
        this.examName = examName;
    }


    // Get Subject
    public String getSubject() {
        return subject;
    }

    // Set Subject
    public void setSubject(String subject) {
        this.subject = subject;
    }


    // Get Registration Date
    public String getRegistrationDate() {
        return registrationDate;
    }

    // Set Registration Date
    public void setRegistrationDate(String registrationDate) {
        this.registrationDate = registrationDate;
    }
    // Get Semester
public String getSemester() {
    return semester;
}

// Set Semester
public void setSemester(String semester) {
    this.semester = semester;
}
}