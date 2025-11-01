using System;

namespace Lecturer_Tutor_Application.Applications.DTOs.Auth;

public class LoginRequest
{
    public string? Email { get; set; }
    public string? Password { get; set; }
    public string? LoginType { get; set; }
    
}
