using AutoMapper;
using DotnetAuthApp.Repos.Models;
using DotnetAuthApp.ViewModels;

namespace DotnetAuthApp.Helper.Mapping
{
    public class AutoMapperHandler : Profile
    {
        public AutoMapperHandler()
        {
            CreateMap<ApplicationUser, UserResponse>();
            CreateMap<ApplicationUser, CurrentUserResponse>();
            CreateMap<UserRegisterRequest, ApplicationUser>();
        }
    }
}
