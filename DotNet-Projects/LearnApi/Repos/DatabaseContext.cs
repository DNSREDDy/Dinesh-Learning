using System;
using System.Collections.Generic;
using LearnApi.Repos.Models;
using Microsoft.EntityFrameworkCore;

namespace LearnApi.Repos;

public partial class DatabaseContext : DbContext
{
    public DatabaseContext()
    {
    }

    public DatabaseContext(DbContextOptions<DatabaseContext> options)
        : base(options)
    {
    }

    public virtual DbSet<TblCustomer> TblCustomers { get; set; }

    public virtual DbSet<TblMenu> TblMenus { get; set; }

    public virtual DbSet<TblOtpManager> TblOtpManagers { get; set; }

    public virtual DbSet<TblPwdManger> TblPwdMangers { get; set; }

    public virtual DbSet<TblRole> TblRoles { get; set; }

    public virtual DbSet<TblRolemenumap> TblRolemenumaps { get; set; }

    public virtual DbSet<TblRolepermission> TblRolepermissions { get; set; }

    public virtual DbSet<TblTempuser> TblTempusers { get; set; }

    public virtual DbSet<TblUser> TblUsers { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see http://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Server=WSIN167\\MSSQLSERVER2019;Database=test_customers;Trusted_Connection=True;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TblMenu>(entity =>
        {
            entity.HasKey(e => e.Code).HasName("PK__tbl_menu__357D4CF837C1B3D5");
        });

        modelBuilder.Entity<TblOtpManager>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__tbl_otpM__3213E83FF11DA251");
        });

        modelBuilder.Entity<TblPwdManger>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__tbl_pwdM__3213E83F87721947");
        });

        modelBuilder.Entity<TblRole>(entity =>
        {
            entity.HasKey(e => e.Code).HasName("PK__tbl_role__357D4CF82FFB6281");
        });

        modelBuilder.Entity<TblRolemenumap>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__tbl_role__3213E83F0604E0AE");
        });

        modelBuilder.Entity<TblRolepermission>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__tbl_role__3213E83FA46A7414");
        });

        modelBuilder.Entity<TblTempuser>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__tbl_temp__3213E83FF81FFA99");
        });

        modelBuilder.Entity<TblUser>(entity =>
        {
            entity.HasKey(e => e.Username).HasName("PK__tbl_user__F3DBC5737CE63CE3");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
