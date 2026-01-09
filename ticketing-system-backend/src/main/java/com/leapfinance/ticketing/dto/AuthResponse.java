package com.leapfinance.ticketing.dto;

public class AuthResponse {

    private String token;
    private String role; // 🔥 add role

    public AuthResponse(String token, String role) {
        this.token = token;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public String getRole() {
        return role;
    }
}
