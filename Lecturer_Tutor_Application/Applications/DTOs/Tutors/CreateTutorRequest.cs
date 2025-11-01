using System;

namespace Lecturer_Tutor_Application.Applications.DTOs.Tutors;

public class CreateTutorRequest
{
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string? Email { get; set; }
    public string? Password { get; set; }
    
}
