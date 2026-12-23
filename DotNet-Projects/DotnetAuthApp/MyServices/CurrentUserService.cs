using DotnetAuthApp.Container;
using System.Security.Claims;

namespace DotnetAuthApp.MyServices
{
    public class CurrentUserService(IHttpContextAccessor httpContextAccessor) : ICurrentUserService
    {
        // '_httpContextAccessor' is an instance of the 'IHttpContextAccessor' interface, 
        //which provides access to the current HTTP context such as the request headers, query strings, and cookies.
        //private readonly IHttpContextAccessor _httpContextAccessor;

        //public CurrentUserService(IHttpContextAccessor httpContextAccessor)
        //{
        //    _httpContextAccessor = httpContextAccessor;
        //}

        public string? GetUserId()
        {
            //HttpContext - returns the current HTTP context.
            //user - returns the current user
            //ClaimTypes.Name - reuturns the Unique ID | UserName to identify the user
            var userId = httpContextAccessor.HttpContext?.User?.FindFirstValue(ClaimTypes.NameIdentifier);
            return userId;
        }
    }
}
