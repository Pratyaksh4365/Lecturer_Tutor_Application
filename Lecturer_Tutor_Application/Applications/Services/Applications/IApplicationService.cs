using System;
using Lecturer_Tutor_Application.Applications.DTOs.Applications;

namespace Lecturer_Tutor_Application.Applications.Services.Applications;

public interface IApplicationService
{
     Task<List<ApplicationDto>> GetAllAsync();
    Task<ApplicationDto?> GetByIdAsync(int id);
    Task<ApplicationDto?> CreateAsync(CreateApplicationRequest request);
    Task<ApplicationDto?> UpdateAsync(int id, UpdateApplicationRequest request);
    Task<bool> AcceptApplicationAsync(int id);
    Task<bool> RejectApplicationAsync(int id);
    Task<bool> AddCourseToApplicationAsync(int applicationId, int courseId);
}
