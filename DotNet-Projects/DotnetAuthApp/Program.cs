using AutoMapper;
using DotnetAuthApp.AppServices;
using DotnetAuthApp.Container;
using DotnetAuthApp.Extensions;
using DotnetAuthApp.Global_Exception_Handler;
using DotnetAuthApp.Helper.Mapping;
using DotnetAuthApp.MyServices;
using DotnetAuthApp.Repos;
using DotnetAuthApp.Repos.Models;
using DotnetAuthApp.ViewModels;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

//When run the application, it will fetch the current http context and access the token. With help of it, it will fetch the current user ID.
builder.Services.AddHttpContextAccessor();

// This service is used to handle error responses in a standardized way.
builder.Services.AddProblemDetails();

builder.Services.AddTransient<IClaimsTransformation, CustomUserClaimsTransformation>();
builder.Services.AddTransient<IAuthRoleService, AuthRoleService>();
builder.Services.AddTransient<IAuthorizationHandler, AuthPolicyService>();


//Adding the services to the Middleware from ../Extensions/WebAppBuilderExtensions.cs
builder.Services.InjectcDb(builder.Configuration)
                .AddPresentation();

//builder.Services.AddAuthorizationBuilder()
//    .AddPolicy(AuthPolicies.FemaleTeachersMoreThan20Years,
//    builder => builder.AddRequirements(new FemaleTeachersMoreThan20YearsRequirement("Female", 20, "Teacher")));
// Add a policy requirement

builder.Services.AddAuthorization(
    options =>
    {
      options.AddPolicy(AuthPolicies.FemaleTeachersMoreThan20Years, 
            policy => policy.AddRequirements(new FemaleTeachersMoreThan20YearsRequirement("Female", 20, "Teacher")));
      options.AddPolicy(AuthPolicies.AdminOnly, policy => policy.RequireRole("Admin"));
    });


builder.Services.AddIdentityApiEndpoints<ApplicationUser>()
                .AddRoles<Role>()
                .AddClaimsPrincipalFactory<UserClaimsPrincipalFactory<ApplicationUser>>()
                .AddEntityFrameworkStores<DatabaseContext>()
                .AddDefaultTokenProviders();

// Add AutoMapper to the services container, specifying the assembly that contains the AutoMapper profiles.
builder.Services.AddAutoMapper(typeof(AutoMapperHandler).Assembly);

builder.Services.ConfigureIdentity();
builder.Services.ConfigureJwt(builder.Configuration);

//builder.Services.ConfigureCors(builder.Configuration);


//This is the Middleware Strating point
var app = builder.Build();

//Enable CORS policy in application with the name of "CorsPolicy".
app.UseCors("MyCorsPolicy");


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

//We have to add it to middleware if you dont have a custom exception handler.
//In this case, we dont need it. Even we added, it wont effect Custom exception handler.
app.UseExceptionHandler();

//Calling the AuthMiddleware from Extensions/AuthExtensions.cs
app.AuthMiddleware();

app.MapControllers();

app.Run();
