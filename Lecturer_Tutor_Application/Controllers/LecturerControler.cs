using Lecturer_Tutor_Application.Applications.DTOs.Lecturers;
using Lecturer_Tutor_Application.Applications.Services.Lectureres;
using Microsoft.AspNetCore.Mvc;

namespace Lecturer_Tutor_Application.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LecturerController(ILecturerService _lecturerService) : ControllerBase
    {

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var lecturers = await _lecturerService.GetAllAsync();
                return Ok(lecturers);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving lecturers", error = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var lecturer = await _lecturerService.GetByIdAsync(id);

                if (lecturer == null)
                {
                    return NotFound(new { message = "Lecturer not found" });
                }

                return Ok(lecturer);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving lecturer", error = ex.Message });
            }
        }


        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateLecturerDto request)
        {
            try
            {
                var lecturer = await _lecturerService.CreateAsync(request);

                if (lecturer == null)
                {
                    return BadRequest(new { message = "Failed to create lecturer. Email may already exist." });
                }

                return CreatedAtAction(nameof(GetById), new { id = lecturer.Id }, lecturer);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error creating lecturer", error = ex.Message });
            }
        }

        
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateLecturerDto request)
        {
            try
            {
                var lecturer = await _lecturerService.UpdateAsync(id, request);

                if (lecturer == null)
                {
                    return NotFound(new { message = "Lecturer not found or email already exists" });
                }

                return Ok(lecturer);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error updating lecturer", error = ex.Message });
            }
        }


        [HttpGet("{id}/jobs")]
        public async Task<IActionResult> GetJobs(int id)
        {
            try
            {
                var jobs = await _lecturerService.GetJobsAsync(id);
                return Ok(jobs);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving jobs", error = ex.Message });
            }
        }

        [HttpGet("{id}/courses")]
        public async Task<IActionResult> GetCourses(int id)
        {
            try
            {
                var courses = await _lecturerService.GetCourseAsync(id);
                return Ok(courses);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error retrieving courses", error = ex.Message });
            }
        }


        [HttpPost("{id}/courses")]
        public async Task<IActionResult> AddCourse(int id, [FromBody] AddCourseRequest request)
        {
            try
            {
                var course = await _lecturerService.AddCourseAsync(id, request.CourseName, request.CourseCode);

                if (course == null)
                {
                    return BadRequest(new { message = "Failed to add course. Lecturer not found or course already assigned." });
                }

                return CreatedAtAction(nameof(GetCourses), new { id }, course);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error adding course", error = ex.Message });
            }
        }

        [HttpDelete("{id}/courses/{courseId}")]
        public async Task<IActionResult> RemoveCourse(int id, int courseId)
        {
            try
            {
                var success = await _lecturerService.RemoveCourseAsync(id, courseId);

                if (!success)
                {
                    return NotFound(new { message = "Lecturer or course not found" });
                }

                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error removing course", error = ex.Message });
            }
        }
    }

    public class AddCourseRequest
    {
        public string CourseName { get; set; } = string.Empty;
        public string CourseCode { get; set; } = string.Empty;


    }
}
