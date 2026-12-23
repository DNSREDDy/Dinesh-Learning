using AutoMapper;
using DotnetAuthApp.Container;
using DotnetAuthApp.Global_Exception_Handler.Custom_Exceptions;
using DotnetAuthApp.Repos;
using DotnetAuthApp.Repos.Models;
using DotnetAuthApp.ViewModels;
using Microsoft.AspNetCore.Identity;
using System.Runtime.Intrinsics.Arm;
using System.Security.Cryptography;
using System.Text;

namespace DotnetAuthApp.MyServices
{
    public class UserService : IUserService
    {
        private readonly ITokenService _tokenService;
        private readonly ILogger<UserService> _logger;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IMapper _mapper;
        private readonly ICurrentUserService _currentUserService;
        private readonly DatabaseContext _context;

        public UserService(ITokenService tokenService, ILogger<UserService> logger, UserManager<ApplicationUser> userManager, IMapper mapper, ICurrentUserService currentUserService, DatabaseContext context)
        {
            _tokenService = tokenService;
            _logger = logger;
            _userManager = userManager;
            _mapper = mapper;
            _currentUserService = currentUserService;
            _context = context;
        }

        public async Task<UserResponse> RegisterUserAsync(UserRegisterRequest newUser)
        {
            _logger.LogInformation("Registering User");
            // This line uses the _userManager instance to find a user in the database by their email address.
            var email = await _userManager.FindByEmailAsync(newUser.Email ?? string.Empty);
            if (email != null)
            {
                _logger.LogError("Email already exists");
            }

            if (!_context.Roles.Any())
            {
                _context.Roles.Add(new Role { Name = "Admin",NormalizedName = "ADMIN" });
                _context.Roles.Add(new Role { Name = "User", NormalizedName = "USER" });
                await _context.SaveChangesAsync();
            }

            // This line uses the _mapper instance to map the newUser of type UserRegisterRequest to an instance of ApplicationUser
            var newUserModel = _mapper.Map<ApplicationUser>(newUser);
            newUserModel.UserName = GenerateUniqueUserName(newUserModel?.FirstName ?? string.Empty, newUserModel?.LastName ?? string.Empty);

            // newUser.Password = new PasswordHasher<ApplicationUser>().HashPassword(newUserModel!, newUser.Password ?? string.Empty);

            //Attempts to create a new user in the database. CreateAsync returns an IdentityResult, which indicates whether the operation was successful or not.
            var result = await _userManager.CreateAsync(newUserModel!, newUser?.Password ?? string.Empty);

            if (!result.Succeeded && newUserModel != null)
            {
                var errors = string.Join(", ", result.Errors.Select(e => e.Description));
                _logger.LogError("Failed to create user: {errors}", errors);
                throw new Exception($"Failed to create user: {errors}");
            }

            _logger.LogInformation("New User Created Successfully");
            /// Assigns the 'User' role to the newly created user.
            //_context.UserRoles.Add(new UserRoles
            //{ UserId = newUserModel!.Id,
            //    RoleId = _context.Roles.FirstOrDefault(r => r.Name == "User")!.Id,
            //    RoleName = "User",
            //    UserName = newUserModel.UserName
            //});

            //await _context.SaveChangesAsync();
           // await _userManager.AddToRoleAsync(newUserModel!, "User");
            // Replacement for above line for Assigning the 'User' role

    //        var existingUserRole = _context.UserRoles
    //.FirstOrDefault(ur => ur.UserId == newUserModel!.Id && ur.RoleId == _context.Roles.FirstOrDefault(r => r.Name == "User")!.Id);

    //        if (existingUserRole == null)
    //        {
                var newUserRole = new UserRoles
                {
                    UserId = newUserModel!.Id,
                    RoleId = _context.Roles.FirstOrDefault(r => r.Name == "User")!.Id,
                    UserName = newUserModel!.UserName,
                    RoleName = "User",
                    CreatedAt = DateTime.Now,
                };
                await _context.UserRoles.AddAsync(newUserRole);
                await _context.SaveChangesAsync();
            
            await _tokenService.GenerateAccessToken(newUserModel!);
            newUserModel!.CreateAt = DateTime.Now;
            newUserModel.UpdateAt = DateTime.Now;
            // This line maps the newUserModel instance to an instance of UserResponse using the_mapper instance. 
            return _mapper.Map<UserResponse>(newUserModel);
        }

        

        public async Task<UserResponse> RegisterUserAsync1(UserRegisterRequest newUser)
        {
            _logger.LogInformation("Registering User");
            // This line uses the _userManager instance to find a user in the database by their email address.
            var email = await _userManager.FindByEmailAsync(newUser.Email ?? string.Empty);
            if(email != null)
            {
                _logger.LogError("Email already exists");
            }
            
            // This line uses the _mapper instance to map the newUser of type UserRegisterRequest to an instance of ApplicationUser
            var newUserModel = _mapper.Map<ApplicationUser>(newUser);
            newUserModel.UserName = GenerateUniqueUserName(newUserModel?.FirstName ?? string.Empty, newUserModel?.LastName ?? string.Empty);

           // newUser.Password = new PasswordHasher<ApplicationUser>().HashPassword(newUserModel!, newUser.Password ?? string.Empty);

            //Attempts to create a new user in the database. CreateAsync returns an IdentityResult, which indicates whether the operation was successful or not.
            var result = await _userManager.CreateAsync(newUserModel!, newUser?.Password ?? string.Empty);

            if(!result.Succeeded && newUserModel != null)
            {
                var errors = string.Join(", ", result.Errors.Select(e => e.Description));
                _logger.LogError("Failed to create user: {errors}", errors);
                throw new Exception($"Failed to create user: {errors}");
            }

            _logger.LogInformation("New User Created Successfully");
            await _tokenService.GenerateAccessToken(newUserModel!);
            newUserModel!.CreateAt = DateTime.Now;
            newUserModel.UpdateAt = DateTime.Now;
            // This line maps the newUserModel instance to an instance of UserResponse using the_mapper instance. 
            return _mapper.Map<UserResponse>(newUserModel);
        }

        private string GenerateUniqueUserName(string firstName , string lastName)
        {
            var userName = $"{firstName}.{lastName}";
            var count = 1;
            if (_userManager.Users.Any(u => u.UserName == userName))
            {
                userName = $"{userName}{count}";
                count++;
            }
            return userName;
        }


        public async Task<string> DeleteUserAsync(Guid userId)
        {
            var user = await _userManager.FindByIdAsync(userId.ToString());
            if (user == null)
            {
                _logger.LogError("User not found");
                throw new Exception("User not found");
            }
            await _userManager.DeleteAsync(user);
            return $"{user.UserName} deleted successfully";
        }

        public async Task<UserResponse> GetByIdAsync(Guid userId)
        {
            _logger.LogInformation("Getting User details by ID");
            var userDetails = await _userManager.FindByIdAsync(userId.ToString());
            if (userDetails == null)
            {
                _logger.LogError("User not found");
                throw new ResourceNotFoundException("ResourceNotFound: User not found");
            }
            return _mapper.Map<UserResponse>(userDetails);
        }


        public async Task<CurrentUserResponse> GetCurrentUserAsync()
        {
            _logger.LogInformation("Current User Details");
            var currentUser = await _userManager.FindByIdAsync(_currentUserService.GetUserId() ?? string.Empty);
            if(currentUser == null)
            {
                _logger.LogError("User not found");
                throw new Exception("User not found");
            }

            var userResponse = _mapper.Map<CurrentUserResponse>(currentUser);
            userResponse.AccessToken = await _tokenService.GenerateAccessToken(currentUser);
            return userResponse;
        }

        public async Task<UserResponse> LoginUserAsync(UserLoginRequest logRequest)
        {

            var loggedUser = await _userManager.FindByEmailAsync(logRequest.Email ?? string.Empty);
            // The CheckPasswordAsync method is an asynchronous method that returns a Task of type bool.
            //logRequest.Password = new PasswordHasher<ApplicationUser>().HashPassword(loggedUser!, logRequest.Password ?? string.Empty);
            Console.WriteLine(logRequest.Password);
            if (loggedUser == null || !await _userManager.CheckPasswordAsync(loggedUser, logRequest.Password ?? string.Empty))
            {
                _logger.LogError("Invalid Email or Passwors");
                throw new Exception("Invalid Email or Password");
            }

            var accessToken = await _tokenService.GenerateAccessToken(loggedUser);
            var refreshToken = _tokenService.GenerateRefreshToken();

            // Hash the refresh token and store it in the database or override the existing refresh token

            // This line uses the SHA256 algorithm to create a hash of the refresh token.
            // The using keyword is used to ensure that the SHA256 instance is disposed of properly when it is no longer needed.
            using var sha256 = SHA256.Create();
            // This line computes the hash of the refresh token using the UTF8 encoding.
            // The GetBytes method is used to convert the refresh token to a byte array, which is then passed to the ComputeHash method.
            // Computing the hash involves passing the refresh token through a one-way algorithm that produces a fixed-size string of characters
            // The resulting hash is a unique, fixed-size string of characters that represents the refresh token
            // This hash is used to store the refresh token securely, without storing the original token itself
            var refreshTokenHash = sha256.ComputeHash(Encoding.UTF8.GetBytes(refreshToken));
            // This line converts the refresh token hash to a base64-encoded string using the Convert.ToBase64String method.
            loggedUser.RefreshToken = Convert.ToBase64String(refreshTokenHash);
            loggedUser.RefreshTokenExpiryTime = DateTime.Now.AddDays(2);

            loggedUser.CreateAt = DateTime.Now;
            loggedUser.UpdateAt = DateTime.Now;

            // Update user information in database
            var result = await _userManager.UpdateAsync(loggedUser);
            if (!result.Succeeded)
            {
                var errors = string.Join(", ", result.Errors.Select(e => e.Description));
                _logger.LogError("Failed to update user: {errors}", errors);
                throw new Exception($"Failed to update user: {errors}");
            }

            var userResponse = _mapper.Map<UserResponse>(loggedUser);
            
            userResponse.AccessToken = accessToken;
            userResponse.RefreshToken = refreshToken;

            return userResponse;
        }

        public async Task<CurrentUserResponse> RefreshTokenAsync(RefreshTokenRequest refreshTokenRequest)
        {
            _logger.LogInformation("Refresh Token");

            // Hash the incoming RefreshToken and compare it with the one stored in the database
            // Compute the hash of the incoming refresh token using the SHA256 algorithm
            using var sha256 = SHA256.Create();
            var refreshTokenHash = sha256.ComputeHash(Encoding.UTF8.GetBytes(refreshTokenRequest.RefreshToken ?? string.Empty));
            var hashedRefreshToken = Convert.ToBase64String(refreshTokenHash);
            
            //We used refresh token instead of user ID to fetch user date. Because, 
            //It is stateless(No need to store user data in memory) 
            //Security, Token Validation(Server validated the refresh token before generating new access token)
            var user = _userManager.Users.FirstOrDefault(u => u.RefreshToken == hashedRefreshToken);
            
            if (user == null)
            {
                _logger.LogError("Invalid Refresh Token");
                throw new Exception("Invalid Refresh Token");
            }

            if(user.RefreshTokenExpiryTime < DateTime.Now)
            {
                _logger.LogError("Refresh Token Expired");
                throw new Exception("Refresh Token Expired");
            }

            var accessToken = await _tokenService.GenerateAccessToken(user);
            _logger.LogInformation("Access token generated successfully");
            var currentUser = _mapper.Map<CurrentUserResponse>(user);
            currentUser.AccessToken = accessToken;
            return currentUser;
        }

       

        public async Task<RevokeRefreshTokenResponse> RevokeRefreshTokenAsync(RefreshTokenRequest refreshTokenRemoveRequest)
        {
            _logger.LogInformation("Revoking Refresh Token");
            try
            {
                var sha256 = SHA256.Create();
                var hashRefreshToken = sha256.ComputeHash(Encoding.UTF8.GetBytes(refreshTokenRemoveRequest.RefreshToken ?? string.Empty));
                var hashedRefreshToken = Convert.ToBase64String(hashRefreshToken);

                var user = _userManager.Users.FirstOrDefault(u => u.RefreshToken == hashedRefreshToken);
                if(user == null)
                {
                    _logger.LogError("Invalid Refresh Token");
                    throw new Exception("Invalid Refresh Token");
                }

                // Validate the refresh token expiry time
                if (user.RefreshTokenExpiryTime < DateTime.Now)
                {
                    _logger.LogWarning("Refresh token expired for user ID: {UserId}", user.Id);
                    throw new Exception("Refresh token expired");
                }

                // Remove the refresh token
                user.RefreshTokenExpiryTime = null;
                user.RefreshToken = null;
                
                // Update the user
                var result = await _userManager.UpdateAsync(user);
                if (!result.Succeeded)
                {
                    return new RevokeRefreshTokenResponse
                    {
                        Message = "Failed to revike the refresh token"
                    };
                }

                _logger.LogInformation("Removed Refresh Token Successfully");
                return new RevokeRefreshTokenResponse
                {
                    Message = "Removed Refresh token Successfully"
                };

            }
            catch(Exception ex)
            {
                _logger.LogError("Failed to revoke the refresh token:{ex}", ex.Message);
                throw new Exception("Failed to revoke the refresh token");
            }
        }

        public async Task<UserResponse> UpdateUserAsync(Guid userId, UpdateUserRequest user)
        {
            var userDetails = await _userManager.FindByIdAsync(userId.ToString());
            if(userDetails == null)
            {
                _logger.LogError("User not found");
                throw new Exception("User not found");
            }
            userDetails.FirstName = user.FirstName;
            userDetails.LastName = user.LastName;
            userDetails.Gender = user.Gender;
            userDetails.Email = user.Email;
            userDetails.UpdateAt = DateTime.Now;

            await _userManager.UpdateAsync(userDetails);
            return _mapper.Map<UserResponse>(userDetails);
        }
    }
}
