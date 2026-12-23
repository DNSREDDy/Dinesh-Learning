using LearnApi.View_Models;

namespace LearnApi.Container
{
    public interface IUserService
    {
        Task<APIResponse> UserRegistration(UserRegister userRegister);

        Task<APIResponse> ConfirmRegistration(int userId, string userName, string otpText);
    }
}
