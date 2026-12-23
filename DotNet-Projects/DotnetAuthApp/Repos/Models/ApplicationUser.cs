using Microsoft.AspNetCore.Identity;

namespace DotnetAuthApp.Repos.Models
{
    // which contains basic properties for a user, such as Id, UserName, Email, etc.
    // It is being inherited by the ApplicationUser class to add custom properties.
    public class ApplicationUser: IdentityUser
    {
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? Gender { get; set; }

        //The refresh token is used to get a new access token when the access token expires.
        //Refresh token allows user to acess the application without Re-Logging again.

        public string? RefreshToken { get; set; }
        public DateTime? RefreshTokenExpiryTime { get; set; }
        public DateTime CreateAt { get; set; }
        public DateTime UpdateAt { get; set; }
        public DateTime DateOfBirth { get; set; }
    }
    //IdentityUser has ID, Email by default
}
