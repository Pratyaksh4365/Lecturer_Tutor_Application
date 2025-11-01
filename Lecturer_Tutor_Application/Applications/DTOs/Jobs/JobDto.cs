using System;
using Lecturer_Tutor_Application.Applications.DTOs.courses;
using Lecturer_Tutor_Application.Applications.DTOs.Lecturers;

namespace Lecturer_Tutor_Application.Applications.DTOs.Jobs;

public class JobDto
{
    public int Id { get; set; }
    public int CourseId { get; set; }
    public CourseDto? Course{ get; set; }
    public string? CourseDescription { get; set; }
    public string? SessionType { get; set; }
    public List<int>? Ranking { get; set; }
    public int LecturerId { get; set; }
    public LecturerDto? Lecturer{ get; set; }
    
}
