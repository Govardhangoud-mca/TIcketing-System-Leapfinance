package com.leapfinance.ticketing.controller;

import com.leapfinance.ticketing.entity.User;
import com.leapfinance.ticketing.enums.Role;
import com.leapfinance.ticketing.service.AdminService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    /**
     * View all users
     * ADMIN only
     */
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return adminService.getAllUsers();
    }

    /**
     * Create new user
     * ADMIN only
     */
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @PostMapping("/users")
    public User createUser(@RequestParam String email,
                           @RequestParam String password,
                           @RequestParam Role role) {

        return adminService.createUser(email, password, role);
    }

    /**
     * Change user role
     * ADMIN only
     */
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @PutMapping("/users/{userId}/role")
    public User changeUserRole(@PathVariable Long userId,
                               @RequestParam Role role) {

        return adminService.changeUserRole(userId, role);
    }

    /**
     * Delete user
     * ADMIN only
     */
    @DeleteMapping("/users/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        adminService.softDeleteUser(id);
        return ResponseEntity.ok("User deactivated successfully");
    }
}
