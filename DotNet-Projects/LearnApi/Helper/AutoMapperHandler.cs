using AutoMapper;
using LearnApi.Models;
using LearnApi.Repos.Models;

namespace LearnApi.Helper
{
    public class AutoMapperHandler:Profile
    {
        public AutoMapperHandler()
        {
           // Create a mapping between TblCustomer and CustomerModel
            CreateMap<TblCustomer, CustomerModel>()
           // Map the IsActive property of TblCustomer to the Status property of CustomerModel
                .ForMember(dest => dest.Status,
                opt => opt.MapFrom(item => (item.IsActive.HasValue && item.IsActive.Value ) ? "Active" : "InActive"))
                .ReverseMap();
            // Enable reverse mapping from CustomerModel to TblCustomer
        }
    }
}
