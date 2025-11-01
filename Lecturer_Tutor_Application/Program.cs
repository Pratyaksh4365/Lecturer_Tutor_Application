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

var app = builder.Build();


if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseAuthorization();

app.MapControllers();

await app.MigrateDbAsync();
app.Run();
