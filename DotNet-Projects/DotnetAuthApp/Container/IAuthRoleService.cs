using DotnetAuthApp.ViewModels;

namespace DotnetAuthApp.Container
{
    public interface IAuthRoleService
    {
        Task<string> UpdateUserRoles(UserRolesRequest userAuthorization);

    }
}
