using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DotnetAuthApp.Migrations
{
    /// <inheritdoc />
    public partial class DeletedCreatedByInUserRoles : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CreatedBy",
                table: "AspNetUserRoles");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "CreatedBy",
                table: "AspNetUserRoles",
                type: "nvarchar(max)",
                nullable: true);
        }
    }
}
