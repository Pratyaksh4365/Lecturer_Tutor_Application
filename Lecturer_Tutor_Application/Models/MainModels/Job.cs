using System;
using Lecturer_Tutor_Application.Models.MainModels;

namespace Lecturer_Tutor_Application.Models.MainModels;

public class Job
{
    public int Id { get; set; }
    public int CourseId { get; set; }
    public Course? Course { get; set; }
    public string? SessionType { get; set; }
    public List<int>? Ranking { get; set; }
    public int LecturerId { get; set; }
    public Lecturer? Lecturer { get; set; }
    public string? Description { get; set; }

    public ICollection<Application>? Applications { get; set; } = [];

}
