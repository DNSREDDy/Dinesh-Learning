using System;
using System.Collections.Generic;
using DotnetAuthApp.Repos.Entities;
using DotnetAuthApp.Repos.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace DotnetAuthApp.Repos;

public partial class DatabaseContext(DbContextOptions<DatabaseContext> options) : IdentityDbContext<ApplicationUser>(options)
{
    public virtual DbSet<ApplicationUser> AspNetUsers { get; set; }

    public virtual DbSet<Role> Role { get; set; }

    public new virtual DbSet<UserRoles> UserRoles { get; set; }



//    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
//#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
//        => optionsBuilder.UseSqlServer("Server=WSIN167\\MSSQLSERVER2019;Database=AuthApp;Trusted_Connection=True;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<UserRoles>()
       .HasDiscriminator<string>("Discriminator")
       .HasValue<UserRoles>("UserRole");
        base.OnModelCreating(modelBuilder);
    }
}
