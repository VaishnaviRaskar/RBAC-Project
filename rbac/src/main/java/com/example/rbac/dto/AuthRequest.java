package com.example.rbac.dto;

import lombok.Data;

@Data
public class AuthRequest {
    private String email;
    private String password;
}