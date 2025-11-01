using System;
using Lecturer_Tutor_Application.Applications.DTOs.Auth;
using Lecturer_Tutor_Application.Data;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;

namespace Lecturer_Tutor_Application.Applications.Services.AuthService;

public class AuthService(ApplicationContext context) : IAuthService
{
    private readonly ApplicationContext _context = context;
    public async Task<AuthResponse?> LoginAsync(LoginRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
        {
            return null;
        }

        if (request.LoginType?.ToLower() == "lecturer")
        {
            Lecturer? lecturer = await _context.Lecturers.FirstOrDefaultAsync(l => l.Email == request.Email);

            if (lecturer is not null)
            {
                if (!BCrypt.Net.BCrypt.Verify(request.Password, lecturer.PasswordHash))
                {
                    return null;
                }

                return new AuthResponse
                {
                    Id = lecturer.Id,
                    FirstName = lecturer.FirstName,
                    LastName = lecturer.LastName,
                    Email = lecturer.Email,
                    UserType = "lecturer",

                };
            }
        }
        else
        {
            Tutor? tutor = await _context.Tutors.FirstOrDefaultAsync(t => t.Email == request.Email);

            if (tutor is not null)
            {
                if (!BCrypt.Net.BCrypt.Verify(request.Password, tutor.PasswordHash))
                {
                    return null;
                }

                return new AuthResponse
                {
                    Id = tutor.Id,
                    FirstName = tutor.FirstName,
                    LastName = tutor.LastName,
                    Email = tutor.Email,
                    UserType = "tutor",

                };
            }
        }

        return null;

    }
    
    public async Task<AuthResponse?> RegisterAsync(RegisterRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
        {
            return null;
        }

        bool lecturer = await _context.Lecturers.AnyAsync(l => l.Email == request.Email);
        bool tutor = await _context.Tutors.AnyAsync(t => t.Email == request.Email);

        if (lecturer || tutor)
        {
            return null;
        }

        var PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

        if (request.IsTutor)
        {
            var newTutor = new Tutor
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                Email = request.Email,
                PasswordHash = PasswordHash,
                DateJoined = DateTime.Now,
                Selections = 0,
            };

            _context.Tutors.Add(newTutor);
            await _context.SaveChangesAsync();

            return new AuthResponse
            {
                Id = newTutor.Id,
                FirstName = newTutor.FirstName,
                Email = newTutor.Email,
                UserType = "tutor",

            };
        }
        else
        {
            var newLecturer = new Lecturer
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                Email = request.Email,
                PasswordHash = PasswordHash,

            };

            _context.Lecturers.Add(newLecturer);
            await _context.SaveChangesAsync();

            return new AuthResponse()
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                Email = request.Email,
                UserType = "lecturer"
            };
        }
    }
    
    
}
