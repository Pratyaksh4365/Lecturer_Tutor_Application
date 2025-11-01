using System;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Lecturer_Tutor_Application.Data.Configurations;

public class ApplicationConfiguration : IEntityTypeConfiguration<Application>
{
    public void Configure(EntityTypeBuilder<Application> builder)
    {
        builder.ToTable("Applications");
        builder.HasKey(application => application.Id);
        builder.Property(application => application.Skills).IsRequired().HasColumnType("json").HasConversion(
            v => System.Text.Json.JsonSerializer.Serialize(v, (System.Text.Json.JsonSerializerOptions?)null),
            v => System.Text.Json.JsonSerializer.Deserialize<List<string>>(v, (System.Text.Json.JsonSerializerOptions?)null) ?? new List<string>()
        );

        builder.Property(application => application.AcademicCredentials).IsRequired().HasColumnType("json").HasConversion(
            v => System.Text.Json.JsonSerializer.Serialize(v, (System.Text.Json.JsonSerializerOptions?)null),
            v => System.Text.Json.JsonSerializer.Deserialize<List<string>>(v, (System.Text.Json.JsonSerializerOptions?)null)

        );

        builder.Property(application => application.Description).HasMaxLength(9000);
        builder.Property(application => application.Status).IsRequired().HasMaxLength(10).HasDefaultValue("pending");
        builder.Property(application => application.Availability).IsRequired().HasMaxLength(500);
        builder.HasOne(application => application.Job).WithMany(job => job.Applications).HasForeignKey(application => application.JobId).OnDelete(DeleteBehavior.Cascade);
        builder.HasOne(application => application.Tutor).WithMany(tutor => tutor.Applications).HasForeignKey(application => application.TutorId).OnDelete(DeleteBehavior.Restrict);
        builder.HasMany(application => application.Courses).WithMany(course => course.Applications).UsingEntity(entity => entity.ToTable("ApplicationCourse"));

        builder.HasIndex(application => application.JobId);
        builder.HasIndex(application => application.TutorId);
        builder.HasIndex(application => application.Status);
    }
}
