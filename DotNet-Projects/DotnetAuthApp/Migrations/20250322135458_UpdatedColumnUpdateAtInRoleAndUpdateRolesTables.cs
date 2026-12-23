using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DotnetAuthApp.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedColumnUpdateAtInRoleAndUpdateRolesTables : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "UpdateAt",
                table: "AspNetRoles",
                type: "datetime2",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "UpdateAt",
                table: "AspNetRoles");
        }
    }
}
