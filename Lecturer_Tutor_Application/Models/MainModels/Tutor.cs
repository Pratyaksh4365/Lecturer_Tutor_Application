using System;

namespace Lecturer_Tutor_Application.Models.MainModels;

public class Tutor
{
    public int Id { get; set; }
    public string? LastName { get; set; }
    public string? FirstName { get; set; }
    public string? Email { get; set; }
    public string? PasswordHash { get; set; }
    public DateTime DateJoined { get; set; }
    public int Selections { get; set; }

    public ICollection<Application>? Applications { get; set; } = [];

}
