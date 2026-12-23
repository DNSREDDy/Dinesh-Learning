using DotnetAuthApp.Container;
using System;
using DotnetAuthApp.Repos.Models;
using DotnetAuthApp.ViewModels;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using DotnetAuthApp.Repos;
using System.Data;
using Microsoft.AspNetCore.Authentication;

namespace DotnetAuthApp.MyServices
{
    public class AuthRoleService(
            DatabaseContext context,
            ILogger<AuthRoleService> logger,
            RoleManager<Role> roleManager,
            UserManager<ApplicationUser> userManager,
            IClaimsTransformation _claimsTransformation
        ) :  IAuthRoleService
    {
        public async Task<string> UpdateUserRoles(UserRolesRequest roleRequest)
        {
            //var claims = authContext.User.Claims;
                
            var role = await roleManager.FindByNameAsync(roleRequest.RoleName!);
            if (role == null)
            {
                role = new Role { Name = roleRequest.RoleName,
                                  CreateAt = DateTime.Now 
                                 };
               var newRole = await roleManager.CreateAsync(role);
                if (!newRole.Succeeded)
                {
                    throw new Exception($"Failed to create role: {string.Join(", ", newRole.Errors.Select(e => e.Description))}");
                }
            }

            // Update user role
            var user = await userManager.FindByEmailAsync(roleRequest.Email!)
                ?? throw new Exception($"Not found user with email: {roleRequest.Email}");

            
            var existingRole = (await userManager.GetRolesAsync(user)).FirstOrDefault();
            var existingRoleId = (await roleManager.FindByNameAsync(existingRole ?? string.Empty))?.Id;
            //var exstingRoleID = context.Roles.FirstOrDefault( r => r.Name == existingRole)!.Id;
            // var hasRole = userRoles.Contains(role.Name!);
            var exuserrole = context.UserRoles.FirstOrDefault(u => u.UserId == user.Id && u.RoleId == existingRoleId);
            if (existingRole != null)
            {
                exuserrole!.RoleId = role.Id;
                exuserrole!.UserName = user.UserName;
                exuserrole.RoleName = role.Name;
                exuserrole.UpdatedAt = DateTime.Now;
                exuserrole.Discriminator = "UserRole";
                context.Update(exuserrole);
                await context.SaveChangesAsync();

                //await userManager.RemoveFromRoleAsync(user, existingRole);
                //await userManager.AddToRoleAsync(user, role.Name!);

                //// Update the user's claims using the IClaimsTransformation instance
                var userClaims   = await userManager.GetClaimsAsync(user);
                if(userClaims != null)
                {
                    await userManager.RemoveClaimAsync(user, userClaims.FirstOrDefault(c => c.Type == "Role" && c.Value == existingRole)!);
                    await userManager.AddClaimAsync(user,new Claim("Role", role.Name!));
                }

                var userRoles = await context.UserRoles.Where(ur => ur.UserId == user.Id && ur.RoleId == role.Id).ToListAsync();

                var usersInRole = await userManager.GetUsersInRoleAsync(role.Name!);
                //var existingUserRole = usersInRole.FirstOrDefault(u => u.Id == user.Id);
                //if (existingUserRole != null)
                //{
                //    existingUserRole.UserName = user.UserName;
                //    existingUserRole.n = role.Name;
                //    existingUserRole.UpdatedAt = DateTime.Now;
                //    await context.SaveChangesAsync();
                //}

                //usersInRole.Where(u => u.Id != user.Id).ToList()
                //       .ForEach(u => userRoles.Add(new UserRoles 
                //{ 
                //    UserId = u.Id, RoleId = role.Id ,
                //    RoleName = role.Name,
                //    UserName = u.UserName, 
                //    CreatedAt = DateTime.Now
                //}));

                var cUserRole = context.UserRoles.FirstOrDefault(u => u.UserId == user.Id && u.RoleId == role.Id);
                var userRole = await context.UserRoles.FindAsync(user.Id, role.Id);
                //await userManager.GetRolesAsync
                // var userRoles = await context.UserRoles.Where(ur => ur.UserId == user.Id).ToListAsync();
                var allUserRoles = await context.UserRoles.ToListAsync();

                if (userRole != null)
                {
                    userRole.UserName = user.UserName;
                    userRole.RoleName = role.Name;
                    userRole.UpdatedAt = DateTime.Now;
                    userRole.Discriminator = "UserRole";
                    await context.SaveChangesAsync();
                }
                
                await context.SaveChangesAsync();
                return "User Role Updated Successfully";
            }
            else
            {
                await userManager.AddToRoleAsync(user, role.Name!);
                return "Role assigned to user Successfully";
            }
        }

    }
}



//Role --> Organization designation as Roles -> Admin, Teacher, User

//Claimes --> Piece of Information about user 
//        --> UserId, Gender, Age, Rank, LibraryId

//Policy --> Criteria defined with roles, claims and conneced logic
//       --> AdminOnly, FemaleTeacherOnly, AdminOrTeacher, HasLibraryId


