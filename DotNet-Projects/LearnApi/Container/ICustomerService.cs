using LearnApi.Helper;
using LearnApi.Models;

namespace LearnApi.Container
{
    public interface ICustomerService
    {
        Task<List<CustomerModel>> GetAllCustomers();

        Task<CustomerModel> GetCustomerByCode(string code);

        Task<ApiResponse> AddCustomer(CustomerModel customer);
            
        Task<ApiResponse> UpdateCustomer(string code, CustomerModel customer);
            
        Task<ApiResponse> DeleteCustomer(string code);
    }
}
