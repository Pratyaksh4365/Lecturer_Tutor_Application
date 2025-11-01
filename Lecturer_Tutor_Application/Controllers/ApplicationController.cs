using Lecturer_Tutor_Application.Applications.DTOs.Applications;
using Lecturer_Tutor_Application.Applications.Services.Applications;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Lecturer_Tutor_Application.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ApplicationController(IApplicationService _applicationService) : ControllerBase
    {
        [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        try
        {
            var applications = await _applicationService.GetAllAsync();
            return Ok(applications);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Error retrieving applications", error = ex.Message });
        }
    }


    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        try
        {
            var application = await _applicationService.GetByIdAsync(id);
            
            if (application == null)
            {
                return NotFound(new { message = "Application not found" });
            }

            return Ok(application);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Error retrieving application", error = ex.Message });
        }
    }


    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateApplicationRequest request)
    {
        try
        {
            var application = await _applicationService.CreateAsync(request);
            
            if (application == null)
            {
                return BadRequest(new { message = "Failed to create application. Tutor or job not found." });
            }

            return CreatedAtAction(nameof(GetById), new { id = application.Id }, application);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Error creating application", error = ex.Message });
        }
    }


    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateApplicationRequest request)
    {
        try
        {
            var application = await _applicationService.UpdateAsync(id, request);
            
            if (application == null)
            {
                return NotFound(new { message = "Application not found" });
            }

            return Ok(application);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Error updating application", error = ex.Message });
        }
    }


    [HttpPost("{id}/accept")]
    public async Task<IActionResult> Accept(int id)
    {
        try
        {
            var success = await _applicationService.AcceptApplicationAsync(id);
            
            if (!success)
            {
                return NotFound(new { message = "Application not found" });
            }

            return Ok(new { message = "Application accepted successfully" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Error accepting application", error = ex.Message });
        }
    }


    [HttpPost("{id}/reject")]
    public async Task<IActionResult> Reject(int id)
    {
        try
        {
            var success = await _applicationService.RejectApplicationAsync(id);
            
            if (!success)
            {
                return NotFound(new { message = "Application not found" });
            }

            return Ok(new { message = "Application rejected successfully" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Error rejecting application", error = ex.Message });
        }
    }

    [HttpPost("{id}/courses/{courseId}")]
    public async Task<IActionResult> AddCourse(int id, int courseId)
    {
        try
        {
            var success = await _applicationService.AddCourseToApplicationAsync(id, courseId);
            
            if (!success)
            {
                return BadRequest(new { message = "Failed to add course. Application or course not found, or course already added." });
            }

            return Ok(new { message = "Course added to application successfully" });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Error adding course to application", error = ex.Message });
        }
    }
    }
}
