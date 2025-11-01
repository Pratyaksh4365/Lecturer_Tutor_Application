using System;
using Lecturer_Tutor_Application.Applications.DTOs.courses;
using Lecturer_Tutor_Application.Applications.DTOs.Jobs;
using Lecturer_Tutor_Application.Applications.DTOs.Lecturers;
using Lecturer_Tutor_Application.Data;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;

namespace Lecturer_Tutor_Application.Applications.Services.Lectureres;

public class LecturerService(ApplicationContext _context) : ILecturerService
{
    public async Task<CourseDto?> AddCourseAsync(int LecturerId, string courseName, string CourseCode)
    {
        Lecturer? lecturer = await _context.Lecturers.Include(l => l.Courses).FirstOrDefaultAsync(l => l.Id == LecturerId);
        if (lecturer is null) return null;

        var existingCourse = await _context.Courses.FirstOrDefaultAsync(c => string.Equals(c.CourseCode, c.CourseCode!.ToUpper()));

        if (existingCourse is not null)
        {
            if (lecturer.Courses!.Any(c => string.Equals(c.CourseCode, existingCourse.CourseCode))) return null;

            lecturer.Courses!.Add(existingCourse);
            await _context.SaveChangesAsync();

            return new CourseDto
            {
                Id = existingCourse.Id,
                CourseName = existingCourse.CourseName,
                CourseCode = existingCourse.CourseCode
            };
        }

        var newCourse = new Course
        {
            CourseName = courseName,
            CourseCode = CourseCode,

        };

        _context.Courses.Add(newCourse);
        lecturer.Courses!.Add(newCourse);
        await _context.SaveChangesAsync();
        return new CourseDto
        {
            Id = newCourse.Id,
            CourseName = newCourse.CourseName,
            CourseCode = newCourse.CourseCode
        };

    }

    public async Task<LecturerDto?> CreateAsync(CreateLecturerDto request)
    {
        bool check = await _context.Lecturers.AnyAsync(l => l.Email == request.Email);

        if (check)
        {
            return null;
        }

        Lecturer newLecturer = new()
        {
            FirstName = request.FirstName,
            LastName = request.LastName,
            Email = request.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),

        };

        _context.Lecturers.Add(newLecturer);
        await _context.SaveChangesAsync();

        return new LecturerDto
        {
            Id = newLecturer.Id,
            FirstName = newLecturer.FirstName,
            LastName = newLecturer.FirstName,
            Email = newLecturer.Email,

        };
    }

    public async Task<List<LecturerDto>> GetAllAsync()
    {
        return await _context.Lecturers.Select(l => new LecturerDto
        {
            Id = l.Id,
            FirstName = l.FirstName,
            LastName = l.LastName,
            Email = l.Email,
        }).ToListAsync();
    }

    public async Task<LecturerDto?> GetByIdAsync(int id)
    {
        Lecturer? lecturer = await _context.Lecturers.FirstOrDefaultAsync(l => l.Id == id);

        if (lecturer is null)
        {
            return null;
        }

        return new LecturerDto
        {
            Id = lecturer.Id,
            FirstName = lecturer.FirstName,
            LastName = lecturer.FirstName,
            Email = lecturer.Email,

        };
    }

    public async Task<List<CourseDto>> GetCourseAsync(int lecturerId)
    {
        var lecturer = await _context.Lecturers.Include(l => l.Courses).FirstOrDefaultAsync(l => l.Id == lecturerId);
        if (lecturer is null) return new List<CourseDto>();

        return lecturer.Courses!.Select(c => new CourseDto
        {
            Id = c.Id,
            CourseName = c.CourseName,
            CourseCode = c.CourseCode,

        }).ToList();
    }

    public async Task<List<JobDto>> GetJobsAsync(int lecturerId)
    {
        var jobs = await _context.Jobs.Include(j => j.Course!).Where(j => j.LecturerId == lecturerId).ToListAsync();

         return jobs.Select(j => new JobDto
        {
            Id = j.Id,
            CourseId = j.CourseId,
            Course = new CourseDto
            {
                Id = j.Course!.Id,
                CourseName = j.Course.CourseName,
                CourseCode = j.Course.CourseCode
            },
            CourseDescription = j.Description,
            SessionType = j.SessionType,
            Ranking = j.Ranking,
            LecturerId = j.LecturerId
        }).ToList();
    }

    public async Task<bool> RemoveCourseAsync(int lecturerId, int courseId)
    {
        Lecturer? lecturer = await _context.Lecturers.Include(l => l.Courses).FirstOrDefaultAsync(l => l.Id == lecturerId);

        if (lecturer is null) return false;

        var course = lecturer.Courses!.FirstOrDefault(c => c.Id == courseId);

        if (course is null) return false;

        lecturer.Courses!.Remove(course);

        await _context.SaveChangesAsync();

        return true;

    }

    public async Task<LecturerDto?> UpdateAsync(int id, UpdateLecturerDto request)
    {
        Lecturer? lecturer = await _context.Lecturers.FirstOrDefaultAsync(l => l.Id == id);

        if (lecturer is null) return null;

        if (!string.IsNullOrWhiteSpace(request.FirstName))
        {
            lecturer.FirstName = request.FirstName;
        }

        if (!string.IsNullOrWhiteSpace(lecturer.LastName))
        {
            lecturer.LastName = request.LastName;
        }

        if (!string.IsNullOrWhiteSpace(request.Email))
        {
            var check = await _context.Lecturers.AnyAsync(l => l.Email == request.Email);

            if (check) return null;

            lecturer.Email = request.Email;
        }

        await _context.SaveChangesAsync();

        return new LecturerDto
        {
            Id = lecturer.Id,
            FirstName = lecturer.FirstName,
            LastName = lecturer.LastName,
            Email = lecturer.Email,


        };
    }
}
