using Lecturer_Tutor_Application.Applications.DTOs.Jobs;
using Lecturer_Tutor_Application.Applications.Services.Jobs;
using Microsoft.AspNetCore.Mvc;

namespace Lecturer_Tutor_Application.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class JobController(IJobService _jobService) : ControllerBase
    {
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var jobs = await _jobService.GetAllAsync();
                return Ok(jobs);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving jobs", error = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var job = await _jobService.GetByIdAsync(id);

                if (job == null)
                {
                    return NotFound(new { message = "Job not found" });
                }

                return Ok(job);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving job", error = ex.Message });
            }
        }

       
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateJobRequest request)
        {
            try
            {
                var job = await _jobService.CreateAsync(request);

                if (job == null)
                {
                    return BadRequest(new { message = "Failed to create job. Course or lecturer not found." });
                }

                return CreatedAtAction(nameof(GetById), new { id = job.Id }, job);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error creating job", error = ex.Message });
            }
        }

      
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateJobRequest request)
        {
            try
            {
                var job = await _jobService.UpdateAsync(id, request);

                if (job == null)
                {
                    return NotFound(new { message = "Job not found" });
                }

                return Ok(job);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error updating job", error = ex.Message });
            }
        }

      
        [HttpPut("{id}/ranking")]
        public async Task<IActionResult> UpdateRanking(int id, [FromBody] List<int> request)
        {
            try
            {
                var success = await _jobService.UpdateRankingAsync(id, request);

                if (!success)
                {
                    return NotFound(new { message = "Job not found" });
                }

                return Ok(new { message = "Ranking updated successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error updating ranking", error = ex.Message });
            }
        }

        [HttpGet("{id}/applications")]
        public async Task<IActionResult> GetApplications(int id)
        {
            try
            {
                var applications = await _jobService.GetApplicationsAsync(id);
                return Ok(applications);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving applications", error = ex.Message });
            }
        }
    }

}


