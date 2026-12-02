package com.exam.onlineexam.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Exam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String examName;

    private String subject;

    private String examDate;

    private String examTime;

    private String duration;

    private String venue;


    // Default constructor
    public Exam() {
    }


    // Get ID
    public Long getId() {
        return id;
    }

    // Set ID
    public void setId(Long id) {
        this.id = id;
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


    // Get Exam Date
    public String getExamDate() {
        return examDate;
    }

    // Set Exam Date
    public void setExamDate(String examDate) {
        this.examDate = examDate;
    }


    // Get Exam Time
    public String getExamTime() {
        return examTime;
    }

    // Set Exam Time
    public void setExamTime(String examTime) {
        this.examTime = examTime;
    }


    // Get Duration
    public String getDuration() {
        return duration;
    }

    // Set Duration
    public void setDuration(String duration) {
        this.duration = duration;
    }


    // Get Venue
    public String getVenue() {
        return venue;
    }

    // Set Venue
    public void setVenue(String venue) {
        this.venue = venue;
    }
}