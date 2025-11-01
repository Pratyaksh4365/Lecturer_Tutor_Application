using Lecturer_Tutor_Application.Applications.DTOs.Auth;
using Lecturer_Tutor_Application.Applications.Services.AuthService;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;


namespace Lecturer_Tutor_Application.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController(IAuthService _authService) : ControllerBase
    {
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            try
            {
                var result = await _authService.LoginAsync(request);

                if (result is null)
                {
                    return Unauthorized(new { message = "Invalid email or password" });
                }

                return Ok(result);
            }
            catch (Exception e)
            {
                return StatusCode(500, new { message = "An error occured during login", error = e.Message });
            }
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        {
            try
            {
                var result = await _authService.RegisterAsync(request);

                if (result is null) return BadRequest(new { message = "Registration Failed, email may already be in use." });

                return Created();
            }
            catch
            {
                return StatusCode(500, new { message = "An error occured during account creation" });
            }
        }
        


    }
    
    
}
