using System;

namespace Lecturer_Tutor_Application.Applications.DTOs.Applications;

public class CreateApplicationRequest
{
    public List<string>? Skills { get; set; }
    public List<string>? AcademicCredentials { get; set; }
    public List<int>? CourseIds { get; set; }
    public string? Description { get; set; }
    public string? Availability { get; set; }
    public int JobId { get; set; }
    public int TutorId{ get; set; }
}
