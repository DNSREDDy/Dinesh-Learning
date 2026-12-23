using AutoMapper;
using LearnApi.Container;
using LearnApi.Helper;
using LearnApi.Repos;
using LearnApi.Services;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Serilog;
using Serilog.Events;
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

builder.Configuration.AddJsonFile("MiddlewareComponents.json");

// Add services to the container.
builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


// Add CORS (Cross-Origin Resource Sharing) policy to the service container
builder.Services.AddCors(options =>
{
    // Get the CORS configuration from the appsettings.json file
    var corsConfig = builder.Configuration.GetSection("Cors").GetSection("AllowSpecificOrigins");
    // Add a CORS policy named "MyCorsPolicy"
    options.AddPolicy("MyCorsPolicy",
        builder =>
        {
    // Allow requests from specific origins (domains, protocols, or ports)
            builder.WithOrigins(corsConfig.GetSection("Origins").Get<string[]>()
            ?? Array.Empty<string>())
            .AllowAnyMethod()
            .AllowAnyHeader();
        });
});

//Configures the rate limiter in the application.
//It reads the "MyRateLimitOptions:MyRateLimit" section from Middleware;json file
var myRateLimit = builder.Configuration.GetSection("MyRateLimitOptions:MyRateLimit");
// Configure the rate limiter.
builder.Services.AddRateLimiter(o =>
  // Add a fixed window limiter.
  o.AddFixedWindowLimiter(policyName: "FixedWindowPolicy", Options =>
  {
      Options.Window = TimeSpan.FromSeconds(double.Parse(myRateLimit["Windowtimer"] ?? "0"));
      Options.PermitLimit = int.Parse(myRateLimit["PermitLimit"] ?? "0");
      Options.QueueLimit = int.Parse(myRateLimit["QueueLimit"] ?? "0");
      Options.QueueProcessingOrder = QueueProcessingOrder.OldestFirst;
  }).RejectionStatusCode=401
);



builder.Services.AddTransient<ICustomerService, CustomerService>();

// Add DbContext to the service container
builder.Services.AddDbContext<DatabaseContext>(options =>
    //The builder.Configuration object is an instance of IConfiguration
    //By Default, the IConfiguration instance is configured to read from the appsettings.json file in the root of the project.
    // Configure DbContext to use SQL Server with connection string from appsettings.json
    options.UseSqlServer(builder.Configuration.GetConnectionString("ApiCon")));


builder.Services.AddAutoMapper(typeof(AutoMapperHandler).Assembly);




/// Retrieves the log path from the application configuration.
var logpath = builder.Configuration.GetSection("Serilog")["WriteTo:0:Args:path"]!;
if (logpath != null)
{
    /// Create a new Serilog logger configuration
    var logger = new LoggerConfiguration()
                .MinimumLevel.Information() //Set the minimum log level to Information
                .WriteTo.File(
                    path: logpath,
                    outputTemplate: "{Timestamp:yyyy-MM-dd HH:mm:ss.fff zzz} [{Level:u3}] {Message:lj}{NewLine}{Exception}",
                    //{Level:u3}: This formats the log level (e.g. Debug, Information, Warning, Error, Fatal) as a three-character uppercase string (e.g. "DBG", "INF", "WRN", "ERR", "FTL")
                    //{Message:lj}: This formats the log message with the following options:
                    //l means "left-justify" the message
                    //j means "json-encode" the message (if it's a JSON object)
                    //{NewLine}: This inserts a newline character after the message
                    //{Exception}: This formats the exception message (if any) that was thrown
                    rollingInterval: RollingInterval.Day
                     //The RollingInterval configuration option specifies how often the log file should be rolled over to a new file.
                     //In this case, the interval is set to Day, which means that a new log file will be created every day.
                     //When the rolling interval is reached, Serilog will create a new log file with a timestamped name (e.g. log-2023-02-20.txt).  
                     // Day, Hour, Minute, Size
                     // restrictedToMinimumLevel: LogEventLevel.Information
                     //configuration option specifies the minimum log level that should be written to the log file.

                     )//configure the logger to write to a file
                .CreateLogger(); // create the logger
    /// Add the Serilog logger to the ASP.NET Core logging pipeline
    builder.Logging.AddSerilog(logger);
}

//Log.Logger = new LoggerConfiguration()
//    .ReadFrom.Configuration(builder.Configuration)
//    .Enrich.FromLogContext()
//    .CreateLogger();

//builder.Host.UseSerilog(); // Important



var app = builder.Build();


app.UseRateLimiter();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Enable CORS
app.UseCors("MyCorsPolicy");

// Redirect HTTP requests to HTTPS to ensure secure communication
app.UseHttpsRedirection();

// Use the Authorization middleware to enable authorization in the application
app.UseAuthorization();

/// This method is used to map the controllers to the application. 
app.MapControllers();

/// This method starts the application and begins accepting HTTP requests.
app.Run();

