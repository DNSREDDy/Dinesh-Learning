using Microsoft.AspNetCore.Authorization;

namespace DotnetAuthApp.ViewModels
{
    public class UserRolesRequest
    {
        public string? Email { get; set; }
        public string? RoleName { get; set; }
        public string? UserName { get; set; }
    }


    public class FemaleTeachersMoreThan20YearsRequirement:IAuthorizationRequirement
    {
        public FemaleTeachersMoreThan20YearsRequirement(string gender, int minimumAge, string role)
        {
            Gender = gender;
            MinimumAge = minimumAge;
            Role = role;
        }
        public string Gender { get; set; } 
        public int MinimumAge { get; set; }
        public string Role { get; set; }
    }

    public class AuthPolicies
    {
        public const string AdminOnly = "AdminOnly";
        public const string FemaleTeachersMoreThan20Years = "FemaleTeachersMoreThan20Years";
    }

    public class UserClaimTypes
    {
        public const string Gender = "Gender";
       // public const string DateOfBirth = "DateOfBirth";
        public const string Role = "Role";
    }
}
