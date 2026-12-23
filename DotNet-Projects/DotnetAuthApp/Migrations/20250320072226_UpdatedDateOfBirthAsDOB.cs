using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DotnetAuthApp.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedDateOfBirthAsDOB : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "DOB",
                table: "AspNetUsers",
                newName: "DateOfBirth");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "DateOfBirth",
                table: "AspNetUsers",
                newName: "DOB");
        }
    }
}
