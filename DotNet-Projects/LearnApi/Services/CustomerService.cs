using AutoMapper;
using LearnApi.Container;
using LearnApi.Helper;
using LearnApi.Models;
using LearnApi.Repos;
using LearnApi.Repos.Models;
using Microsoft.EntityFrameworkCore;

namespace LearnApi.Services
{
    public class CustomerService : ICustomerService
    {
        private readonly DatabaseContext _Context;
        private readonly IMapper _mapper;
        private readonly ILogger<CustomerService> _logger;

        public CustomerService(DatabaseContext context, IMapper mapper, ILogger<CustomerService> logger)
        {
            _Context = context;
            _mapper = mapper;
            _logger = logger;
        }


        public async Task<List<CustomerModel>> GetAllCustomers()
        {
            List<CustomerModel> customersList = new List<CustomerModel>();
            var _response = await _Context.TblCustomers.ToListAsync();
            if (_response != null)
            {
                customersList = _mapper.Map<List<CustomerModel>>(_response);
               var customersList1 = _mapper.Map<List<TblCustomer>, List<CustomerModel>>(_response);
            }
            return customersList;
        }

        public async Task<CustomerModel> GetCustomerByCode(string code)
        {
            CustomerModel customer = new CustomerModel();
            var _response = await _Context.TblCustomers.FindAsync(code);
            if(_response != null)
            {
                customer = _mapper.Map<CustomerModel>(_response);
            }
            return customer;
        }

        public async Task<ApiResponse> AddCustomer(CustomerModel customer)
        {
            ApiResponse response = new ApiResponse();
            try
            {
               _logger.LogInformation("Customer added");
              TblCustomer customerdat = _mapper.Map<TblCustomer>(customer);
              await _Context.TblCustomers.AddAsync(customerdat);
              await _Context.SaveChangesAsync();
              response.Message = "Customer Added Successfully";
              response.ResponseCode = 201;
              response.Result = customer.Code;
            }
            catch (Exception ex)
            {
                _logger.LogInformation("Customer added, but, ignore");
                _logger.LogError("Exception while adding customere: " +ex.Message);
            }
            return response;
        }

        public async Task<ApiResponse> UpdateCustomer(string code, CustomerModel customer)
        {
          ApiResponse response = new ApiResponse();
            try
            {
                var customerData = await _Context.TblCustomers.FindAsync(code);
                if(customerData != null)
                {
                    customerData.Name = customer.Name;
                    customerData.Email = customer.Email;
                    customerData.Phone = customer.Phone;
                    customerData.IsActive = customer.IsActive;
                    customerData.Creditlimit = customer.Creditlimit;
                    await _Context.SaveChangesAsync();
                    response.Message = "Customer updated Successfully";
                    response.ResponseCode = 201;
                    response.Result = customer.Code;
                }
                else
                {
                    response.ResponseCode = 404;
                    response.Message = "Customer not found";
                }
            }
            catch(Exception ex){
                response.ResponseCode = 500;
                response.Message = ex.Message;
            }
            return response;     
        }

        public async Task<ApiResponse> DeleteCustomer(string code)
        {
            ApiResponse response = new ApiResponse();
            try
            {
                var customer = await _Context.TblCustomers.FindAsync(code);
                if (customer != null)
                {
                    _Context.TblCustomers.Remove(customer);
                    await _Context.SaveChangesAsync();
                    response.Message = "Customer deleted Successfully";
                    response.ResponseCode = 201;
                    response.Result = code;
                }
                else
                {
                    response.ResponseCode = 404;
                    response.Message = "Customer not found";
                }
            }
            catch (Exception ex)
            {
                response.ResponseCode = 500;
                response.Message = ex.Message;
            }
            return response;
        }

        }
    }

