package com.eduresume.teacherportal.service;

import com.eduresume.teacherportal.dto.AuthRequest;
import com.eduresume.teacherportal.dto.AuthResponse;
import com.eduresume.teacherportal.dto.RegisterRequest;
import com.eduresume.teacherportal.model.TeacherProfile;
import com.eduresume.teacherportal.model.User;
import com.eduresume.teacherportal.repository.TeacherProfileRepository;
import com.eduresume.teacherportal.repository.UserRepository;
import com.eduresume.teacherportal.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final TeacherProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        User.Role role = "STAFF".equalsIgnoreCase(request.getRole()) ? User.Role.STAFF : User.Role.TEACHER;
        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .mobile(request.getMobile())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(role)
                .build();
        userRepository.save(user);
        String token = jwtUtil.generateToken(user.getEmail());
        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .email(user.getEmail())
                .name(user.getFirstName() + " " + user.getLastName())
                .role(user.getRole().name())
                .profileCompleted(false)
                .build();
    }

    public AuthResponse login(AuthRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials"));
        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new BadCredentialsException("Invalid credentials");
        }
        String token = jwtUtil.generateToken(user.getEmail());
        Optional<TeacherProfile> profile = profileRepository.findByUserId(user.getId());
        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .email(user.getEmail())
                .name(user.getFirstName() + " " + user.getLastName())
                .role(user.getRole().name())
                .profileId(profile.map(TeacherProfile::getId).orElse(null))
                .profileCompleted(profile.map(TeacherProfile::getProfileCompleted).orElse(false))
                .build();
    }
}
