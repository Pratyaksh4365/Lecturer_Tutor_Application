using System;
using Lecturer_Tutor_Application.Applications.DTOs.Applications;
using Lecturer_Tutor_Application.Applications.DTOs.Jobs;

namespace Lecturer_Tutor_Application.Applications.Services.Jobs;

public interface IJobService
{
    Task<List<JobDto>> GetAllAsync();
    Task<JobDto?> GetByIdAsync(int id);
    Task<JobDto?> CreateAsync(CreateJobRequest request);
    Task<JobDto?> UpdateAsync(int id, UpdateJobRequest request);
    Task<bool> UpdateRankingAsync(int id, List<int> ranking);
    Task<List<ApplicationDto>> GetApplicationsAsync(int jobId);
}
