using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DotnetAuthApp.Migrations
{
    /// <inheritdoc />
    public partial class AddeDOBtoAppUser : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "DateOfBirth",
                table: "AspNetUsers",
                newName: "DOB");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "DOB",
                table: "AspNetUsers",
                newName: "DateOfBirth");
        }
    }
}
