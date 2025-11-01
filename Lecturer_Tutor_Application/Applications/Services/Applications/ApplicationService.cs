using System;
using Lecturer_Tutor_Application.Applications.DTOs.Applications;
using Lecturer_Tutor_Application.Applications.DTOs.Jobs;
using Lecturer_Tutor_Application.Applications.DTOs.Tutors;
using Lecturer_Tutor_Application.Data;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;

namespace Lecturer_Tutor_Application.Applications.Services.Applications;

public class ApplicationService(ApplicationContext _context) : IApplicationService
{

    private ApplicationDto MapToDto(Application application)
    {
        return new ApplicationDto
        {
            Id = application.Id,
            Skills = application.Skills,
            AcademicCredentials = application.AcademicCredentials,
            Description = application.Description,
            Status = application.Status,
            Availability = application.Availability,
            Comments = application.Comments,
            JobId = application.JobId,
            TutorId = application.TutorId,

            Tutor = new TutorDto
            {
                Id = application.Tutor!.Id,
                FirstName = application.Tutor.FirstName,
                LastName = application.Tutor.LastName,
                Email = application.Tutor.Email,
                DateJoined = application.Tutor.DateJoined,
                Selections = application.Tutor.Selections,

            },

            Job = new JobDto
            {
                Id = application.Job!.Id,
                CourseId = application.Job!.Course!.Id,
                Course = new()
                {
                    Id = application.Job.Course.Id,
                    CourseName = application.Job.Course.CourseName,
                    CourseCode = application.Job.Course.CourseName,

                },
                CourseDescription = application.Job.Description,
                SessionType = application.Job.SessionType,
                Ranking = application.Job.Ranking,
                LecturerId = application.Job!.Lecturer!.Id,

            },
            CourseNames = application.Courses!.Select(c => c.CourseName!).ToList()
        };
    }
    public async Task<bool> AcceptApplicationAsync(int id)
    {
        var application = await _context.Applications.Include(a => a.Tutor).FirstOrDefaultAsync(a => a.Id == id);

        if (application == null) return false;

        application.Status = "accepted";
        application.Tutor!.Selections += 1;

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> AddCourseToApplicationAsync(int applicationId, int courseId)
    {
        var application = await _context.Applications.Include(a => a.Courses).FirstOrDefaultAsync(a => a.Id == applicationId);
        if (application is null) return false;

        var course = await _context.Courses.FindAsync(courseId);

        if (course is null) return false;

        if (application.Courses!.Any(c => c.Id == courseId)) return false;

        _context.Courses.Add(course);
        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<ApplicationDto?> CreateAsync(CreateApplicationRequest request)
    {
        var tutor = await _context.Tutors.FindAsync(request.TutorId);
        if (tutor == null) return null;

       
        var job = await _context.Jobs.FindAsync(request.JobId);
        if (job == null) return null;

        var application = new Application
        {
            Skills = request.Skills,
            AcademicCredentials = request.AcademicCredentials,
            Description = request.Description,
            Status = "pending",
            Availability = request.Availability,
            JobId = request.JobId,
            TutorId = request.TutorId
        };

        
        if (request.CourseIds != null && request.CourseIds.Count != 0)
        {
            var courses = await _context.Courses
                .Where(c => request.CourseIds.Contains(c.Id))
                .ToListAsync();

            application.Courses = courses;
        }

        _context.Applications.Add(application);
        await _context.SaveChangesAsync();

        application = await _context.Applications
            .Include(a => a.Tutor)
            .Include(a => a.Job)
                .ThenInclude(j => j!.Course)
            .Include(a => a.Job)
                .ThenInclude(j => j!.Lecturer)
            .Include(a => a.Courses)
            .FirstAsync(a => a.Id == application.Id);

        return MapToDto(application);
    }

    public async Task<List<ApplicationDto>> GetAllAsync()
    {
        var applications = await _context.Applications
            .Include(a => a.Tutor)
            .Include(a => a.Job)
                .ThenInclude(j => j!.Course)
            .Include(a => a.Job)
                .ThenInclude(j => j!.Lecturer)
            .Include(a => a.Courses)
            .ToListAsync();

        return applications.Select(a => MapToDto(a)).ToList();
    }

    public async Task<ApplicationDto?> GetByIdAsync(int id)
    {
        var application = await _context.Applications
            .Include(a => a.Tutor)
            .Include(a => a.Job)
                .ThenInclude(j => j!.Course)
            .Include(a => a.Job)
                .ThenInclude(j => j!.Lecturer)
            .Include(a => a.Courses)
            .FirstOrDefaultAsync(a => a.Id == id);

        if (application is null) return null;

        return MapToDto(application);
    }

    public async Task<bool> RejectApplicationAsync(int id)
    {
        var application = await _context.Applications.FirstOrDefaultAsync(a => a.Id == id);
        if (application is null) return false;

        application.Status = "rejected";
        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<ApplicationDto?> UpdateAsync(int id, UpdateApplicationRequest request)
    {
         var application = await _context.Applications
            .Include(a => a.Tutor)
            .Include(a => a.Job)
                .ThenInclude(j => j!.Course)
            .Include(a => a.Job)
                .ThenInclude(j => j!.Lecturer)
            .Include(a => a.Courses)
            .FirstOrDefaultAsync(a => a.Id == id);

        if (application == null) return null;

        if (!string.IsNullOrWhiteSpace(request.Status))
            application.Status = request.Status;

        if (request.Comments != null)
            application.Comments = request.Comments;

        await _context.SaveChangesAsync();

        return MapToDto(application);
    }

}
