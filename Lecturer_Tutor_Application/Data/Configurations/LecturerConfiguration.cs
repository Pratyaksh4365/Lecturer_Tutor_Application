using System;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Lecturer_Tutor_Application.Data;

public class LecturerConfiguration : IEntityTypeConfiguration<Lecturer>
{
    public void Configure(EntityTypeBuilder<Lecturer> builder)
    {
        builder.ToTable("Lecturers");

        builder.HasKey(lecturer => lecturer.Id);
        builder.Property(lecturer => lecturer.FirstName).IsRequired().HasMaxLength(100);
        builder.Property(lecturer => lecturer.LastName).IsRequired().HasMaxLength(100);
        builder.HasIndex(lecturer => lecturer.Email).IsUnique();
        builder.Property(lecturer => lecturer.PasswordHash).IsRequired().HasMaxLength(255);
        builder.HasMany(lecturer => lecturer.Jobs).WithOne(job => job.Lecturer).HasForeignKey(job => job.LecturerId).OnDelete(DeleteBehavior.Cascade);
        builder.HasMany(lecturer => lecturer.Courses).WithMany(course => course.Lecturers).UsingEntity(entity => entity.ToTable("LecturerCourses"));
    }
}
