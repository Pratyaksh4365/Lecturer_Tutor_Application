using System;
using Microsoft.EntityFrameworkCore;

namespace Lecturer_Tutor_Application.Data;

public static class ApplicationMigrationsAutomation 
{
    public static async Task MigrateDbAsync(this WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var dbContext = scope.ServiceProvider.GetRequiredService<ApplicationContext>();
        await dbContext.Database.MigrateAsync();
    }
}
