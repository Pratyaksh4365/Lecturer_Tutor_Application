using System;

namespace Lecturer_Tutor_Application.Applications.DTOs.Auth;

public class RegisterRequest
{
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string? Email { get; set; }
    public string? Password { get; set; }
    public bool IsTutor { get; set; }    
}
