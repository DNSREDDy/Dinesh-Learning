using AutoMapper;
using LearnApi.Container;
using LearnApi.Models;
using LearnApi.Repos.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace LearnApi.Controllers
{
    [EnableRateLimiting("FixedWindowPolicy")]
    [Route("api/[controller]")]
    [ApiController]
    public class CustomerController : ControllerBase
    {
        private readonly ICustomerService customerService;
        private readonly IMapper _mapper;
        public CustomerController(ICustomerService customerService, IMapper mapper)
        { 
            this.customerService = customerService;
            _mapper = mapper;
        }

        [HttpGet("GetAllCustomers")]
        public async Task<IActionResult> GetAllCustomers()
        {
            try
            {
                List<CustomerModel> data = await this.customerService.GetAllCustomers();
                if (data == null || data.Count == 0)
                {
                    return NotFound("No Customers Found");
                }
                return Ok(data);
            }
            catch(Exception ex)
            {
                Console.WriteLine(ex.Message);
                return StatusCode(500, $"Error: {ex.Message}"); 
            }
        }

        [HttpGet("GetCustomerByCode")]
        public async Task<IActionResult> GetCustomerByCode(string code)
        {
            try
            {
                var data = await this.customerService.GetCustomerByCode(code);
                if (data == null)
                {
                    return NotFound("No Customers Found");
                }
                return Ok(data);
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.Message);
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpPost("CreateCustomer")]
        public async Task<IActionResult> AddCustomer(CustomerModel customer)
        {
            var reponse = await this.customerService.AddCustomer(customer);
            return Ok(reponse);
        }

        [HttpPut("UpdataCustomer")]
        public async Task<IActionResult> UpdateCustomer(string code, CustomerModel customer)
        {
            var reponse = await customerService.UpdateCustomer(code, customer);
            return Ok(reponse);
        }

        [HttpDelete("DeleteCustomer")]
        public async Task<IActionResult> DeleteCustomer(string code)
        {
            var reponse = await customerService.DeleteCustomer(code);
            return Ok(reponse);
        }
    }
}
