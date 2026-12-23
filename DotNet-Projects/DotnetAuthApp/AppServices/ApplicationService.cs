using DotnetAuthApp.Repos;
using DotnetAuthApp.ViewModels;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace DotnetAuthApp.AppServices
{
    public static partial class ApplicationService
    {
        public static void ConfigureCors(IServiceCollection services, IConfiguration configuration)
        {
            // Add CORS (Cross-Origin Resource Sharing) policy to the service container
            services.AddCors(
                options =>
                {
                    // Get the CORS configuration from the appsettings.json file
                    var corsConfig = configuration.GetSection("Cors").GetSection("AllowSpecificOrigins");
                    // Add a CORS policy named "MyCorsPolicy"
                    options.AddPolicy("MyCorsPolicy",builder =>
                            {
                    // Allow requests from specific origins (domains, protocols, or ports)
                                builder.WithOrigins(corsConfig.GetSection("Origins").Get<string[]>() ?? Array.Empty<string>())
                                .WithHeaders()
                                .WithMethods();
                            });
                });
        }

        // This is an extension method that extends the IServiceCollection interface.
        // The 'this' keyword before IServiceCollection services indicates that this method is an extension method.
        public static void ConfigureIdentity(this IServiceCollection services)
        {
            // This line adds the IdentityCore service to the service collection.
            // The generic type parameter <IdentityUser> specifies the type of user that will be used with the identity system.
            services.AddIdentityCore<IdentityUser>(o =>
            {
                // The 'o' parameter represents the IdentityOptions object, which contains various settings for the identity system.
                // This line sets the password requirements for the identity system.
                // In this case, we're setting it to false, which means that non-alphanumeric characters are not required.
                o.Password.RequireNonAlphanumeric = false;
                // In this case, we're setting it to true, which means that at least one digit is required.
                o.Password.RequireDigit = true;
                // In this case, we're setting it to true, which means that at least one lowercase letter is required.
                o.Password.RequireLowercase = true;
                // In this case, we're setting it to false, which means that uppercase letters are not required.
                o.Password.RequireUppercase = false;
                // In this case, we're setting it to 8, which means that the password must be at least 8 characters long.
                o.Password.RequiredLength = 8;
                /// Adds Entity Framework stores to the Identity system, allowing for database storage of user data.
            }).AddEntityFrameworkStores<DatabaseContext>()
              // The AddDefaultTokenProviders method adds the default token providers for email confirmation, password reset, and two-factor authentication.
              .AddDefaultTokenProviders();
        }


        //This code configures JWT (JSON Web Token) authentication for an ASP.NET Core application. 
        //When client send a request to the server, the server will validate the JWT token and authenticate the user.
        // For every request, it will check if the JWT token is valid and if the user is authenticated.
        //If the token is valid, the code checks the token's claims (e.g., user ID, roles) to determine if the client has permission to access the requested resource.
        //Without JWT token validation, Role-Based Authorization (RBAC) will not work as expected in your application.
        public static void ConfigureJwt(this IServiceCollection services, IConfiguration configuration)
        {
            var jwtSettings = configuration.GetSection("JwtSettings").Get<JwtSettings>();
            if (jwtSettings == null || string.IsNullOrEmpty(jwtSettings.Key))

            {
                throw new InvalidOperationException("JWT secret key is not configured.");
            }

            var secretKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.Key));

            services.AddAuthorization(options =>
            {
                 // Configure the fallback authorization policy to require authentication using the JWT Bearer scheme
                options.FallbackPolicy = new AuthorizationPolicyBuilder()
                //This specifies that the policy will use the JWT Bearer scheme to authenticate incoming requests.
                .AddAuthenticationSchemes(JwtBearerDefaults.AuthenticationScheme)
                //This means that any incoming request must include a valid JWT token in the Authorization header.
                .RequireAuthenticatedUser()
                //Builds the authorization policy with the specified settings
                .Build();
            });


            services.AddAuthentication(o =>
            {
                // This specifies the scheme that will be used to authenticate incoming requests.
                o.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                // This specifies the scheme that will be used to challenge the client for authentication
                //when an unauthenticated request is made.
                o.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            })




                .AddJwtBearer(o =>
                 {
                     o.TokenValidationParameters = new TokenValidationParameters
                     {
                         ValidateIssuer = true,
                         ValidateAudience = true,
                         ValidateLifetime = true,
                         ValidateIssuerSigningKey = true,
                         ValidIssuer = jwtSettings.ValidIssuer,
                         ValidAudience = jwtSettings.ValidAudience,
                         IssuerSigningKey = secretKey
                     };
                

                o.Events = new JwtBearerEvents
                {
                    OnChallenge = context =>
                    {
                        context.HandleResponse();
                        context.Response.StatusCode = 401;
                        context.Response.ContentType = "application/json";
                        var result = System.Text.Json.JsonSerializer.Serialize(new
                        {
                            message = "You are not authorized to access this resource. Please authenticate."
                        });
                        return context.Response.WriteAsync(result);
                    },
                };
            });
        }
    }
}
