package com.exam.onlineexam.service;

import com.exam.onlineexam.entity.Admin;
import com.exam.onlineexam.repository.AdminRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AdminService {

    private final AdminRepository adminRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    // Admin Login
    public Admin loginAdmin(String username, String password) {

        Optional<Admin> admin =
                adminRepository.findByUsername(username);

        if (admin.isPresent()) {

            Admin existingAdmin = admin.get();

            /*
             * Check BCrypt encrypted password
             */
            if (passwordEncoder.matches(
                    password,
                    existingAdmin.getPassword())) {

                return existingAdmin;
            }

            /*
             * If the existing admin account still has
             * the old plain-text password, convert it
             * to BCrypt automatically.
             */
            if (existingAdmin.getPassword().equals(password)) {

                String encryptedPassword =
                        passwordEncoder.encode(password);

                existingAdmin.setPassword(encryptedPassword);

                adminRepository.save(existingAdmin);

                return existingAdmin;
            }
        }

        return null;
    }
}