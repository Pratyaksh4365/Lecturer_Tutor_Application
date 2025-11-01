using System;

namespace Lecturer_Tutor_Application.Applications.DTOs.Jobs;

public class CreateJobRequest
{
    public int CourseId { get; set; }
    public string? CourseDescription { get; set; }
    public string? SessionType { get; set; }
    public int LecturerId{ get; set; }
}
