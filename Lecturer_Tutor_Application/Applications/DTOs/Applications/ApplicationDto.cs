using System;
using Lecturer_Tutor_Application.Applications.DTOs.Jobs;
using Lecturer_Tutor_Application.Applications.DTOs.Tutors;

namespace Lecturer_Tutor_Application.Applications.DTOs.Applications;

public class ApplicationDto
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
    
    public  TutorDto? Tutor { get; set; }
    public JobDto? Job { get; set; }
    public  List<string>? CourseNames{ get; set; }
}
