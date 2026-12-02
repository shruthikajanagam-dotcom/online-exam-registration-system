package com.exam.onlineexam.controller;

import com.exam.onlineexam.entity.Admin;
import com.exam.onlineexam.service.AdminService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginAdmin(
            @RequestBody Admin loginAdmin) {

        Admin admin =
                adminService.loginAdmin(
                        loginAdmin.getUsername(),
                        loginAdmin.getPassword()
                );

        if (admin != null) {

            return ResponseEntity.ok(
                    "Admin login successful"
            );
        }

        return ResponseEntity
                .status(401)
                .body("Invalid admin username or password");
    }
}