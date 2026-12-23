using DotnetAuthApp.Container;
using DotnetAuthApp.MyServices;
using DotnetAuthApp.ViewModels;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DotnetAuthApp.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IAuthRoleService _authService;

        public AuthController(IUserService userService, IAuthRoleService authService)
        {
            _userService = userService;
            _authService = authService;
        }

        [HttpPost("Register")]
        [AllowAnonymous]
        public async Task<IActionResult> Register([FromBody] UserRegisterRequest request)
        {
            var userResponse = await _userService.RegisterUserAsync(request);
            return Ok(userResponse);
        }

        [HttpPost("Login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login([FromBody] UserLoginRequest request)
        {
            var userResponse = await _userService.LoginUserAsync(request);
            return Ok(userResponse);
        }

        [HttpGet("user/{id}")]
        [AllowAnonymous] 
        public async Task<IActionResult> GetById(Guid id)
        {
            var response = await _userService.GetByIdAsync(id);
            return Ok(response);
        }

        [HttpPost("refresh-token")]
        [Authorize]
        public async Task<IActionResult> RefreshToken([FromBody] RefreshTokenRequest request)
        {
            var response = await _userService.RefreshTokenAsync(request);
            return Ok(response);
        }

        [HttpPost("revoke-refresh-token")]
        [Authorize]
        public async Task<IActionResult> RevokeRefreshToken([FromBody] RefreshTokenRequest request)
        {
            var response = await _userService.RevokeRefreshTokenAsync(request);
            if (response != null && response.Message == "Refresh token revoked successfully")
            {
                return Ok(response);
            }
            return BadRequest(response);
        }

        [HttpGet("current-user")]
        [Authorize]
        public async Task<IActionResult> GetCurrentUser()
        {
            var response = await _userService.GetCurrentUserAsync();
            return Ok(response);
        }

        [HttpDelete("user/{id}")]
        //[Authorize]
        [Authorize(Policy = AuthPolicies.FemaleTeachersMoreThan20Years)]
        public async Task<IActionResult> Delete(Guid id)
        {
           var response = await _userService.DeleteUserAsync(id);
            return Ok(response);
        }

        [HttpPost("UpdateRoles")]
       // [Authorize(Policy = AuthPolicies.AdminOnly)]
        public async Task<IActionResult> UpdateRoles([FromBody] UserRolesRequest request)
        {
            var response = await _authService.UpdateUserRoles(request);
            return Ok(response);
        }
    }
}
