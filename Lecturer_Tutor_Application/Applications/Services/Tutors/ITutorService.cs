using System;
using Lecturer_Tutor_Application.Applications.DTOs.Applications;
using Lecturer_Tutor_Application.Applications.DTOs.Tutors;

namespace Lecturer_Tutor_Application.Applications.Services.Tutors;

public interface ITutorService
{
    Task<List<TutorDto>> GetAllAsync();
    Task<TutorDto?> GetByIdAsync(int id);
    Task<TutorDto?> CreateAsync(CreateTutorRequest request);
    Task<TutorDto?> UpdateAsync(int id, UpdateTutorDto request);
    Task<List<ApplicationDto>> GetApplicationsAsync(int tutorId);

}
