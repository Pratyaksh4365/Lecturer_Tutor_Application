using System;
using Lecturer_Tutor_Application.Applications.DTOs.Auth;

namespace Lecturer_Tutor_Application.Applications.Services.AuthService;

public interface IAuthService
{
    Task<AuthResponse?> LoginAsync(LoginRequest request);
    Task<AuthResponse?> RegisterAsync(RegisterRequest request);
}
