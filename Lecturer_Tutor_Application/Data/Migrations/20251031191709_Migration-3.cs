using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Lecturer_Tutor_Application.Data.Migrations
{
    /// <inheritdoc />
    public partial class Migration3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "AcademicCredentials",
                table: "Applications",
                type: "json",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "Json");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "AcademicCredentials",
                table: "Applications",
                type: "Json",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "json");
        }
    }
}
