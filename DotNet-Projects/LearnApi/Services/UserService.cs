using AutoMapper;
using LearnApi.Container;
using LearnApi.Repos;
using LearnApi.View_Models;

namespace LearnApi.Services
{
    public class UserService:IUserService
    {
        private readonly DatabaseContext _Context;
        private readonly IMapper _mapper;

        public UserService(DatabaseContext context, IMapper mapper)
        {
            _Context = context;
            _mapper = mapper;
        }

        Task<APIResponse> IUserService.UserRegistration(UserRegister userRegister)
        {

            throw new NotImplementedException();
        }

        Task<APIResponse> IUserService.ConfirmRegistration(int userId, string userName, string otpText)
        {
            throw new NotImplementedException();
        }


    }
}
