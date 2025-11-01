using System;
using System.Runtime.CompilerServices;

namespace Lecturer_Tutor_Application.Applications.DTOs.Jobs;

public class UpdateJobRequest
{
    public string? CourseDescription { get; set; }
    public string? SessionType { get; set; }
    public List<int>? Ranking{ get; set; }
}
