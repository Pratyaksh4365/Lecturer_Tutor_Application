using Lecturer_Tutor_Application.Applications.DTOs.Tutors;
using Lecturer_Tutor_Application.Applications.Services.Tutors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Lecturer_Tutor_Application.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TutorsController(ITutorService _tutorService) : ControllerBase
    {
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var tutors = await _tutorService.GetAllAsync();
                return Ok(tutors);
            }
            catch (Exception e)
            {
                return StatusCode(500, new { message = "Error retrieving tutors", error = e.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetByIdAsync(int id)
        {
            try
            {
                var tutor = await _tutorService.GetByIdAsync(id);
                if (tutor is null) return NotFound(new { message = "tutor not found" });

                return Ok(tutor);
            }
            catch (Exception e)
            {
                return StatusCode(500, new { message = "Error retrieving tutor", error = e.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateTutorRequest request)
        {
            try
            {
                var tutor = await _tutorService.CreateAsync(request);

                if (tutor is null) return BadRequest(new { message = "Failed to create tutor, Email may be taken" });
                return Created();
            }
            catch (Exception e)
            {
                return StatusCode(500, new { message = "Error creating tutor", error = e.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateTutorDto request)
        {
            try
            {
                var tutor = await _tutorService.UpdateAsync(id, request);
                if (tutor is null) return NotFound(new { message = "tutor not found or email already exists" });

                return Ok(tutor);
            }
            catch (Exception e)
            {
                return StatusCode(500, new { message = "Error updating tutor", error = e.Message });
            }
        }

        [HttpGet("{id}/applications")]
        public async Task<IActionResult> GetApplications(int id)
        {
            try
            {
                var applications = _tutorService.GetApplicationsAsync(id);
                return Ok(applications);
            }
            catch (Exception e)
            {
                return StatusCode(500, new { message = "Error fetching applications", error = e.Message });
            }
        }


    }

}
