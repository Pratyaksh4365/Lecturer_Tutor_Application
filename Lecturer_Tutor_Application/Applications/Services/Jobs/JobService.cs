using System;
using Lecturer_Tutor_Application.Applications.DTOs.Applications;
using Lecturer_Tutor_Application.Applications.DTOs.courses;
using Lecturer_Tutor_Application.Applications.DTOs.Jobs;
using Lecturer_Tutor_Application.Applications.DTOs.Lecturers;
using Lecturer_Tutor_Application.Applications.DTOs.Tutors;
using Lecturer_Tutor_Application.Data;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;

namespace Lecturer_Tutor_Application.Applications.Services.Jobs;

public class JobService(ApplicationContext _context) : IJobService
{
    public async Task<JobDto?> CreateAsync(CreateJobRequest request)
    {
        var course = await _context.Courses.FindAsync(request.CourseId);
        if (course == null) return null;

        // Verify lecturer exists
        var lecturer = await _context.Lecturers.FindAsync(request.LecturerId);
        if (lecturer == null) return null;

        var job = new Job
        {
            CourseId = request.CourseId,
            Description = request.CourseDescription,
            SessionType = request.SessionType,
            LecturerId = request.LecturerId
        };

        _context.Jobs.Add(job);
        await _context.SaveChangesAsync();

        // Reload with relationships
        job = await _context.Jobs
            .Include(j => j.Course)
            .Include(j => j.Lecturer)
            .FirstAsync(j => j.Id == job.Id);

        return new JobDto
        {
            Id = job.Id,
            CourseId = job.CourseId,
            Course = new CourseDto
            {
                Id = job.Course!.Id,
                CourseName = job.Course.CourseName,
                CourseCode = job.Course.CourseCode
            },
            CourseDescription = job.Description,
            SessionType = job.SessionType,
            Ranking = job.Ranking,
            LecturerId = job.LecturerId,
            Lecturer = new LecturerDto
            {
                Id = job.Lecturer!.Id,
                FirstName = job.Lecturer.FirstName,
                LastName = job.Lecturer.LastName,
                Email = job.Lecturer.Email
            }
        };
    }

    public async Task<List<JobDto>> GetAllAsync()
    {
         var jobs = await _context.Jobs
            .Include(j => j.Course)
            .Include(j => j.Lecturer)
            .Include(j => j.Applications)
            .ToListAsync();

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
            LecturerId = j.LecturerId,
            Lecturer = new LecturerDto
            {
                Id = j.Lecturer!.Id,
                FirstName = j.Lecturer.FirstName,
                LastName = j.Lecturer.LastName,
                Email = j.Lecturer.Email
            }
        }).ToList();
    }

    public async Task<List<ApplicationDto>> GetApplicationsAsync(int jobId)
    {
        var applications = await _context.Applications
            .Include(a => a.Tutor)
            .Include(a => a.Job)
                .ThenInclude(j => j!.Course)
            .Include(a => a.Courses)
            .Where(a => a.JobId == jobId)
            .ToListAsync();

        return applications.Select(a => new ApplicationDto
        {
            Id = a.Id,
            Skills = a.Skills,
            AcademicCredentials = a.AcademicCredentials,
            Description = a.Description,
            Status = a.Status,
            Availability = a.Availability,
            Comments = a.Comments,
            JobId = a.JobId,
            TutorId = a.TutorId,
            Tutor = new TutorDto
            {
                Id = a.Tutor!.Id,
                FirstName = a.Tutor.FirstName,
                LastName = a.Tutor.LastName,
                Email = a.Tutor.Email,
                DateJoined = a.Tutor.DateJoined,
                Selections = a.Tutor.Selections
            },
            CourseNames = a.Courses!.Select(c => c.CourseName!).ToList()
        }).ToList();
    }

    public async Task<JobDto?> GetByIdAsync(int id)
    {
        var job = await _context.Jobs
            .Include(j => j.Course)
            .Include(j => j.Lecturer)
            .Include(j => j.Applications)
            .FirstOrDefaultAsync(j => j.Id == id);

        if (job == null) return null;

        return new JobDto
        {
            Id = job.Id,
            CourseId = job.CourseId,
            Course = new CourseDto
            {
                Id = job.Course!.Id,
                CourseName = job.Course.CourseName,
                CourseCode = job.Course.CourseCode
            },
            CourseDescription = job.Description,
            SessionType = job.SessionType,
            Ranking = job.Ranking,
            LecturerId = job.LecturerId,
            Lecturer = new LecturerDto
            {
                Id = job.Lecturer!.Id,
                FirstName = job.Lecturer.FirstName,
                LastName = job.Lecturer.LastName,
                Email = job.Lecturer.Email
            }
        };
    }

    public async Task<JobDto?> UpdateAsync(int id, UpdateJobRequest request)
    {
      var job = await _context.Jobs.FindAsync(id);
        if (job == null) return null;

        if (!string.IsNullOrWhiteSpace(request.CourseDescription))
            job.Description = request.CourseDescription;

        if (!string.IsNullOrWhiteSpace(request.SessionType))
            job.SessionType = request.SessionType;

        if (request.Ranking != null)
            job.Ranking = request.Ranking;

        await _context.SaveChangesAsync();

        // Reload with relationships
        job = await _context.Jobs
            .Include(j => j.Course)
            .Include(j => j.Lecturer)
            .FirstAsync(j => j.Id == id);

        return new JobDto
        {
            Id = job.Id,
            CourseId = job.CourseId,
            Course = new CourseDto
            {
                Id = job.Course!.Id,
                CourseName = job.Course.CourseName,
                CourseCode = job.Course.CourseCode
            },
            CourseDescription = job.Description,
            SessionType = job.SessionType,
            Ranking = job.Ranking,
            LecturerId = job.LecturerId,
            Lecturer = new LecturerDto
            {
                Id = job.Lecturer!.Id,
                FirstName = job.Lecturer.FirstName,
                LastName = job.Lecturer.LastName,
                Email = job.Lecturer.Email
            }
        };  
    }

    public async Task<bool> UpdateRankingAsync(int id, List<int> ranking)
    {
        var job = await _context.Jobs.FindAsync(id);
        if (job is null) return false;

        job.Ranking = ranking;
        await _context.SaveChangesAsync();

        return true;
    }
}
