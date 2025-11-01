using System;

namespace Lecturer_Tutor_Application.Models.MainModels;

public class Application
{
    public int Id { get; set; }
    public List<string>? Skills { get; set; }
    public List<string>? AcademicCredentials { get; set; }
    public string? Description { get; set; }
    public string? Status { get; set; }
    
    public string? Availability { get; set; }
    public string? Comments { get; set; }

    public int JobId { get; set; }
    public int TutorId { get; set; }
    
    public Job? Job { get; set; }
    public Tutor? Tutor { get; set; }

    public ICollection<Course>? Courses { get; set; } = [];
}
