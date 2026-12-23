using DotnetAuthApp.Container;
using DotnetAuthApp.Repos.Models;
using DotnetAuthApp.ViewModels;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

namespace DotnetAuthApp.MyServices
{
    public class TokenService : ITokenService
    {
        private readonly SymmetricSecurityKey _secretkey;

        private readonly string? _validIssuer;
        private readonly string? _validAudience;
        private readonly double _expires;
       //A class in ASP.NET Core Identity that provides methods for managing user accounts
        private readonly UserManager<ApplicationUser> _userManager;
        //used for logging messages, errors, and other information.
        private readonly ILogger<TokenService> _logger;


        public TokenService(IConfiguration configuration, UserManager<ApplicationUser> userManager, ILogger<TokenService> logger)
        {
            _userManager = userManager;
            _logger = logger;
            //when you use Get<JwtSettings>(), it will bind the configuration values to an instance of the JwtSettings class.
            //This means that the properties of the JwtSettings class will be populated with the corresponding values from the configuration.
            var jwtSettings = configuration.GetSection("JwtSettings").Get<JwtSettings>();
            if(jwtSettings == null | string.IsNullOrEmpty(jwtSettings?.Key))
            {
                throw new InvalidOperationException("JWT secret key is not configured.");
            }
            _secretkey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings?.Key ?? string.Empty));
            _validIssuer = jwtSettings?.ValidIssuer;
            _validAudience = jwtSettings?.ValidAudience;
            _expires = jwtSettings!.Expires;
        }

        public async Task<string> GenerateAccessToken(ApplicationUser user)
        {
            // Create signing credentials using the secret key and HMAC SHA256 signature algorithm
            //When generating a JWT token, the SigningCredentials instance is used to add a secret code (digital signature) to the token.makes the JWT token secure and trustworthy.
            var signingCredentials = new SigningCredentials(_secretkey, SecurityAlgorithms.HmacSha256Signature);//Key lenght - 32 characters
            var claims = await GetClaimsAsync(user);
            var tokenOptions = GenerateTokenOptions(signingCredentials, claims);
            // WriteToken is a method that takes a JwtSecurityToken instance and returns a string representation of the token.
            return new JwtSecurityTokenHandler().WriteToken(tokenOptions);
        }


        private JwtSecurityToken GenerateTokenOptions(SigningCredentials signingCredentials, List<Claim> claims)
        {
     // Create a new JWT security token with the specified issuer, audience, claims, expiration, and signing credentials.
            return new JwtSecurityToken
            (
                issuer : _validIssuer,
                audience : _validAudience,
                // The claims to include in the token (e.g. user ID, roles, etc.)
                claims: claims,
                // The signing credentials to use for the token
                signingCredentials: signingCredentials,
                expires : DateTime.Now.AddMinutes(_expires)
            );
        }

        private async Task<List<Claim>> GetClaimsAsync(ApplicationUser user)
        {
            //Claim: A claim is a statement about a user's identity, such as their name, email
            //address, role, or permission. Claims are used to authenticate and authorize users.
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.Name, user?.UserName ?? string.Empty),
                new Claim(ClaimTypes.NameIdentifier, user?.Id ?? string.Empty),
                new Claim(ClaimTypes.Email, user?.Email ?? string.Empty),
                new Claim("FirstName", user?.FirstName ?? string.Empty),
                new Claim("LastName", user?.LastName ?? string.Empty),
                new Claim(UserClaimTypes.Gender, user?.Gender ?? string.Empty),
                new Claim(ClaimTypes.DateOfBirth, user?.DateOfBirth.ToString("yyyy-MM-dd") ?? string.Empty)
                // claims.AddRange(roles.Select(role => new Claim(ClaimTypes.Role, role)));        
            };
            // Get the roles associated with the user
            var roles = await _userManager.GetRolesAsync(user);
            claims.AddRange(roles.Select(role => new Claim(UserClaimTypes.Role, role)));
            //From the User roles list, Create the new claim for each role and
            //add it to the claimsTypes.Role
            return claims;
        }

        public string GenerateRefreshToken()
        {
            // Create a byte array to store the random number with size of 64 elements.
            var randomNumber = new byte[64];
            // Create a RandomNumberGenerator instance to generate cryptographically secure random numbers
            using var rng = RandomNumberGenerator.Create();
            //GetBytes() Fills the byte array with cryptographically strong random numbers
            rng.GetBytes(randomNumber);
            // Convert the byte array to a base64-encoded string
            var refreshToken = Convert.ToBase64String(randomNumber);
            return refreshToken;
        }

    }
}
