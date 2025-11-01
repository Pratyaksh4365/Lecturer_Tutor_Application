using System;

namespace Lecturer_Tutor_Application.Applications.DTOs.Tutors;

public class TutorDto
{
    public int Id { get; set; }
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string? Email { get; set; }
    public DateTime DateJoined { get; set; }
    public int Selections { get; set; }
}
