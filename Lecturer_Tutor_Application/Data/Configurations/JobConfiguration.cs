using System;
using Lecturer_Tutor_Application.Models;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Lecturer_Tutor_Application.Data.Configurations;

public class JobConfiguration : IEntityTypeConfiguration<Job>
{
    public void Configure(EntityTypeBuilder<Job> builder)
    {
        builder.ToTable("Jobs");
        builder.HasKey(job => job.Id);
        builder.HasOne(job => job.Course).WithMany(course => course.Jobs).HasForeignKey(job => job.CourseId).OnDelete(DeleteBehavior.Restrict);
        builder.Property(job => job.Description).IsRequired().HasMaxLength(9000);
        builder.Property(job => job.Ranking).HasColumnType("json").HasConversion(
            v => System.Text.Json.JsonSerializer.Serialize(v, (System.Text.Json.JsonSerializerOptions?)null),
            v => System.Text.Json.JsonSerializer.Deserialize<List<int>>(v, (System.Text.Json.JsonSerializerOptions?)null)
        );
        builder.HasOne(job => job.Lecturer).WithMany(lectuer => lectuer.Jobs).HasForeignKey(job => job.LecturerId).OnDelete(DeleteBehavior.Cascade);
        builder.HasMany(job => job.Applications).WithOne(application => application.Job).HasForeignKey(application => application.JobId).OnDelete(DeleteBehavior.Cascade);

        builder.HasIndex(job => job.CourseId);
        builder.HasIndex(job => job.LecturerId);

    }
}
