using DotnetAuthApp.Container;
using DotnetAuthApp.Global_Exception_Handler;
using DotnetAuthApp.MyServices;
using DotnetAuthApp.Repos;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;

namespace DotnetAuthApp.Extensions
{
    public static class WebAppBuilderExtensions
    {
        public static IServiceCollection AddPresentation(this IServiceCollection services)
        {
            // By using a custom exception handler, we can provide a more customized and user-friendly error handling experience.
            // Add a custom exception handler to the services container
            // This will catch and handle any unhandled exceptions that occur in the application
            services.AddExceptionHandler<GlobalExceptionsHandler>();

             // Add services to the container.

            services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            services.AddEndpointsApiExplorer();

            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "User Auth", Version = "v1", Description = "Services to Authenticate user" });


                c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
                {
                    Name = "Authorization",
                    Type = SecuritySchemeType.Http,
                    Scheme = "Bearer",
                    BearerFormat = "JWT",
                    In = ParameterLocation.Header,
                    Description = "Please enter a valid token in the following format: {your token here} do not add the word 'Bearer' before it."
                });

                c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                },
                Scheme = "oauth2",
                Name = "Bearer",
                In = ParameterLocation.Header,
            },
            new List<string>()
        }
    });
            });

            ////Adding Identity
            //// Identity roles (of type IdentityRole) can be assigned to Application users (of type ApplicationUser). 
            //builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
            ////This line adds Entity Framework stores to the Identity system, using the ApplicationDbContext as the database context.
            //    .AddEntityFrameworkStores<ApplicationDbContext>()
            //    .AddDefaultTokenProviders();
            return services;
        }

        public static IServiceCollection InjectcDb(this IServiceCollection services, IConfiguration configuration)
        {
            services.AddDbContext<DatabaseContext>(options =>
            {
                options.UseSqlServer(configuration.GetConnectionString("ApiCon"));
            });
            services.AddScoped<ICurrentUserService, CurrentUserService>();
            services.AddScoped<ITokenService, TokenService>();
            services.AddScoped<IUserService, UserService>();
            return services;
        }
    }
}
