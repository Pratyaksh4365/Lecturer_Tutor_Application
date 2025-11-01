using System;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Lecturer_Tutor_Application.Data.Configurations;

public class CourseConfiguration : IEntityTypeConfiguration<Course>
{
    public void Configure(EntityTypeBuilder<Course> builder)
    {
        builder.ToTable("Courses");
        builder.HasKey(course => course.Id);
        builder.Property(course => course.CourseName).IsRequired().HasMaxLength(100);
        builder.Property(course => course.CourseCode).IsRequired().HasMaxLength(8);
        builder.HasIndex(course => course.CourseCode).IsUnique();
    }
}
