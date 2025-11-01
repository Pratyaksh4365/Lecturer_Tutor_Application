using System;

namespace Lecturer_Tutor_Application.Models.MainModels;

public class Course
{
    public int Id { get; set; }
    public string? CourseName { get; set; }
    public string? CourseCode { get; set; }

    public ICollection<Lecturer>? Lecturers { get; set; } = [];
    public ICollection<Application>? Applications { get; set; } = [];

    public int JobId { get; set; }
    public ICollection<Job>? Jobs { get; set; } = [];
}
