using System;

namespace Lecturer_Tutor_Application.Models.MainModels;

public class Lecturer
{
    public int Id { get; set; }
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string? Email { get; set; }

    public string? PasswordHash { get; set; }

    public ICollection<Job>? Jobs { get; set; } = [];
    public ICollection<Course>? Courses { get; set; } = [];
}
