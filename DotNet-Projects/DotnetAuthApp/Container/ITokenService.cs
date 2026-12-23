using DotnetAuthApp.Repos.Models;

namespace DotnetAuthApp.Container
{
    public interface ITokenService
    {
        //method will return a string value asynchronously.
        Task<string> GenerateAccessToken(ApplicationUser user);
        string GenerateRefreshToken();
    }
}
