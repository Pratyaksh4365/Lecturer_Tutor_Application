using Lecturer_Tutor_Application.Applications.Services.Applications;
using Lecturer_Tutor_Application.Applications.Services.AuthService;
using Lecturer_Tutor_Application.Applications.Services.Jobs;
using Lecturer_Tutor_Application.Applications.Services.Lectureres;
using Lecturer_Tutor_Application.Applications.Services.Tutors;
using Lecturer_Tutor_Application.Data;


var builder = WebApplication.CreateBuilder(args);


var connStrings = builder.Configuration.GetConnectionString("ApplicationDatabase");
builder.Services.AddSqlite<ApplicationContext>(connStrings);

builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<ILecturerService, LecturerService>();
builder.Services.AddScoped<ITutorService, TutorService>();
builder.Services.AddScoped<IJobService, JobService>();
builder.Services.AddScoped<IApplicationService, ApplicationService>();


builder.Services.AddControllers();

builder.Services.AddOpenApi();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseCors("AllowFrontend");

// Add an endpoint for handling OPTIONS requests to /api/tutors (for CORS preflight)
// app.MapMethods("/api/tutors", ["OPTIONS"], (HttpContext context) =>
// {
//     context.Response.Headers.Append("Access-Control-Allow-Origin", "http://localhost:3000");
//     context.Response.Headers.Append("Access-Control-Allow-Methods", "POST, OPTIONS");
//     context.Response.Headers.Append("Access-Control-Allow-Headers", "Content-Type");
//     return Results.StatusCode(200);
// });




if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseAuthorization();

app.MapControllers();

await app.MigrateDbAsync();
app.Run();
