using System;
using Lecturer_Tutor_Application.Applications.DTOs.Applications;
using Lecturer_Tutor_Application.Applications.DTOs.Tutors;
using Lecturer_Tutor_Application.Data;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;

namespace Lecturer_Tutor_Application.Applications.Services.Tutors;

public class TutorService(ApplicationContext _context) : ITutorService
{
    public async Task<List<TutorDto>> GetAllAsync()
    {
        var tutors = await _context.Tutors.Select(t => new TutorDto
        {
            Id = t.Id,
            FirstName = t.FirstName,
            LastName = t.LastName,
            Email = t.Email,
            DateJoined = t.DateJoined,
            Selections = t.Selections,

        }).ToListAsync();

        return tutors;
    }

    public async Task<TutorDto?> GetByIdAsync(int id)
    {
        var tutor = await _context.Tutors.FirstOrDefaultAsync(tutor => tutor.Id == id);

        if (tutor is null)
        {
            return null;
        }

        return new TutorDto
        {
            Id = tutor.Id,
            FirstName = tutor.FirstName,
            LastName = tutor.LastName,
            Email = tutor.Email,
            DateJoined = tutor.DateJoined,
            Selections = tutor.Selections,
        };
    }

    public async Task<TutorDto?> CreateAsync(CreateTutorRequest request)
    {
        if (await _context.Tutors.AnyAsync(tutor => tutor.Email == request.Email))
        {
            return null;
        }

        Tutor tutor = new()
        {
            FirstName = request.FirstName,
            LastName = request.LastName,
            Email = request.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            DateJoined = DateTime.Now,
            Selections = 0,
        };

        _context.Tutors.Add(tutor);
        await _context.SaveChangesAsync();


        return new TutorDto
        {
            Id = tutor.Id,
            FirstName = tutor.FirstName,
            LastName = tutor.LastName,
            Email = tutor.Email,
            DateJoined = tutor.DateJoined,
            Selections = tutor.Selections,

        };

    }

    public async Task<TutorDto?> UpdateAsync(int id, UpdateTutorDto request)
    {
        var tutor = await _context.Tutors.FirstOrDefaultAsync(tutor => tutor.Id == id);
        if (tutor is null)
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(request.FirstName))
        {
            tutor.FirstName = request.FirstName;
        }
        if (!string.IsNullOrWhiteSpace(request.LastName))
        {
            tutor.LastName = request.LastName;
        }
        if (!string.IsNullOrWhiteSpace(request.Email))
        {
            bool check = await _context.Tutors.AnyAsync(t => t.Email == request.Email);
            if (check)
            {
                return null;
            }
            tutor.Email = request.Email;
        }

        await _context.SaveChangesAsync();

        return new TutorDto
        {
            Id = tutor.Id,
            FirstName = tutor.FirstName,
            LastName = tutor.LastName,
            Email = tutor.Email,
            DateJoined = tutor.DateJoined,
            Selections = tutor.Selections
        };
    }

    public async Task<List<ApplicationDto>> GetApplicationsAsync(int id)
    {
        var applications = await _context.Applications.Include(a => a.Job).ThenInclude(j => j!.Course).Include(a => a.Job).ThenInclude(j => j!.Lecturer).Include(a => a.Courses).Where(a => a.TutorId == id).ToListAsync();

        return applications.Select(a => new ApplicationDto
        {
            Id = a.Id,
            Skills = a.Skills,
            AcademicCredentials = a.AcademicCredentials,
            Status = a.Status,
            Availability = a.Availability,
            Comments = a.Comments,
            JobId = a.JobId,
            TutorId = a.TutorId,
            CourseNames = a.Courses!.Select(c => c.CourseName!).ToList()
        }).ToList();
    }

}
