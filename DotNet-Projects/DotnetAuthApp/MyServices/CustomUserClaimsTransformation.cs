using DotnetAuthApp.Repos.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Identity;
using System.Security.Claims;

namespace DotnetAuthApp.MyServices
{
    public class CustomUserClaimsTransformation(UserManager<ApplicationUser> _userManager) : IClaimsTransformation
    {
        public async Task<ClaimsPrincipal> TransformAsync(ClaimsPrincipal principal)
        {
            var user = _userManager.GetUserAsync(principal).Result;
            if (user != null)
            {
                var updatedClaims = await _userManager.GetClaimsAsync(user);

                principal.Identities.FirstOrDefault()?.TryRemoveClaim(principal.Claims.FirstOrDefault());
                principal.AddIdentity(new ClaimsIdentity(updatedClaims));
            }
            return principal;
        }
    }
}
