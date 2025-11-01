using System;
using Lecturer_Tutor_Application.Models.MainModels;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Lecturer_Tutor_Application.Data.Configurations;

public class TutorConfiguration : IEntityTypeConfiguration<Tutor>
{
    public void Configure(EntityTypeBuilder<Tutor> builder)
    {
        builder.ToTable("Tutors");
        builder.HasKey(tutor => tutor.Id);
        builder.Property(tutor => tutor.FirstName).IsRequired().HasMaxLength(100);
        builder.Property(tutor => tutor.LastName).IsRequired().HasMaxLength(100);
        builder.HasIndex(tutor => tutor.Email).IsUnique();
        builder.Property(tutor => tutor.PasswordHash).IsRequired().HasMaxLength(255);
        builder.Property(tutor => tutor.DateJoined).IsRequired();
        builder.Property(tutor => tutor.Selections).IsRequired().HasDefaultValue(0);

        builder.HasMany(tutor => tutor.Applications).WithOne(application => application.Tutor).HasForeignKey(application => application.TutorId).OnDelete(DeleteBehavior.Cascade);
    }
}
