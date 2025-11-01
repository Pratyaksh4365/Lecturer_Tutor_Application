using System;
using Lecturer_Tutor_Application.Applications.DTOs.courses;
using Lecturer_Tutor_Application.Applications.DTOs.Jobs;
using Lecturer_Tutor_Application.Applications.DTOs.Lecturers;

namespace Lecturer_Tutor_Application.Applications.Services.Lectureres;

public interface ILecturerService
{
    Task<List<LecturerDto>> GetAllAsync();
    Task<LecturerDto?> GetByIdAsync(int id);
    Task<LecturerDto?> CreateAsync(CreateLecturerDto request);
    Task<LecturerDto?> UpdateAsync(int id, UpdateLecturerDto request);
    Task<List<JobDto>> GetJobsAsync(int lecturerId);
    Task<List<CourseDto>> GetCourseAsync(int lecturerId);
    Task<CourseDto?> AddCourseAsync(int LecturerId, string courseName, string CourseCode);
    Task<bool> RemoveCourseAsync(int lecturerId, int courseId);
}
