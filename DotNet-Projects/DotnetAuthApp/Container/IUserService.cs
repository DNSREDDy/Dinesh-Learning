using DotnetAuthApp.ViewModels;

namespace DotnetAuthApp.Container
{
    public interface IUserService
    {
        Task<UserResponse> RegisterUserAsync(UserRegisterRequest user);
        Task<UserResponse> LoginUserAsync(UserLoginRequest user);

        Task<CurrentUserResponse> GetCurrentUserAsync();

        Task<UserResponse> GetByIdAsync(Guid userId);

        Task<string> DeleteUserAsync(Guid userId);

        Task<UserResponse> UpdateUserAsync(Guid userId, UpdateUserRequest user);
           
        Task<RevokeRefreshTokenResponse> RevokeRefreshTokenAsync(RefreshTokenRequest refreshTokenRemoveRequest);

        Task<CurrentUserResponse>  RefreshTokenAsync(RefreshTokenRequest refreshTokenRequest);
    }
}
