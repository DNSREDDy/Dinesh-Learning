using DotnetAuthApp.Container;
using DotnetAuthApp.Repos.Models;
using DotnetAuthApp.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using System.Security.Claims;

namespace DotnetAuthApp.MyServices
{
    public class AuthPolicyService(ICurrentUserService currentUser, UserManager<ApplicationUser> userManager) : AuthorizationHandler<FemaleTeachersMoreThan20YearsRequirement>
    {
        protected async override Task HandleRequirementAsync(AuthorizationHandlerContext context, 
                                                       FemaleTeachersMoreThan20YearsRequirement requirement)
        {
            var claims = context.User.Claims;
            var currentUserId = currentUser.GetUserId();
            var currentUserDetails = await userManager.FindByIdAsync(currentUserId!);
            DateTime dateOfBirth = currentUserDetails!.DateOfBirth;
            
           // var dateOfBirthClaim = claims.FirstOrDefault(c => c.Type == dob.ToString());
            if (dateOfBirth != null)
            {
                var DOB = DateTime.Parse(dateOfBirth!.ToString());
                var age = CalculateAge(DOB);

                if (claims.Any(c => c.Type == UserClaimTypes.Gender && c.Value == requirement.Gender) &&
                               (age > requirement.MinimumAge) &&
              //claims.Any(c => c.Type == UserClaimTypes.Age && int.Parse(c.Value) > requirement.MinimumAge) &&
              claims.Any(c => c.Type == UserClaimTypes.Role && c.Value == requirement.Role))
                {
                    context.Succeed(requirement);
                }
            }
        }

        public int CalculateAge(DateTime dateOfBirth)
        {
            var today = DateTime.Today;
            var age = today.Year - dateOfBirth.Year;
            if (today.Month < dateOfBirth.Month || (today.Month == dateOfBirth.Month && today.Day < dateOfBirth.Day))
            {
                age--;
            }
            return age;
        }

    }
}
