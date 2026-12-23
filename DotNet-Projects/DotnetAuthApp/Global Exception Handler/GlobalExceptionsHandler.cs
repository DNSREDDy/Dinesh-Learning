using DotnetAuthApp.Global_Exception_Handler.Custom_Exceptions;
using DotnetAuthApp.ViewModels;
using Microsoft.AspNetCore.Diagnostics;
using System.Net;

namespace DotnetAuthApp.Global_Exception_Handler
{
    // By using a custom exception handler, we can provide a more customized and user-friendly error handling experience.
    public class GlobalExceptionsHandler : IExceptionHandler
    {
        //It logs the  messages that are specific to the class and mension the class Name for reference
        private readonly ILogger<GlobalExceptionsHandler> _logger;

        public GlobalExceptionsHandler(ILogger<GlobalExceptionsHandler> logger)
        {
            _logger = logger;
        }


        public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
        {
            _logger.LogError(exception, exception.Message);
            var errorResponse = new ErrorResponse
            {
                // Set the Title property of the ErrorResponse instance to the name of the exception type.
                ExceptionType = exception.GetType().Name,
                Message = exception.Message,
                context = httpContext.Request.Path
            };

            switch (exception)
            {
                case ResourceNotFoundException:
                     errorResponse.StatusCode = (int)HttpStatusCode.NotFound;
                     break;

                case BadHttpRequestException:
                    errorResponse = new ErrorResponse
                    {
                       // Title = exception.GetType().Name,
                        Message = exception.Message,
                        StatusCode = (int)HttpStatusCode.NotFound
                    };
                    break;

                default:
                    errorResponse.Message = "Internal Server Error";
                    errorResponse.StatusCode = 500;
                    break;
            }

            // This will include the HTTP status code that will be sent back to the client.
            httpContext.Response.StatusCode = errorResponse.StatusCode;
            //httpcontext has the data about Http Request & Http Response
            //// It writes the error response as JSON to the response body, and also sets the Content-Type header to application/json.
            await httpContext.Response.WriteAsJsonAsync(errorResponse, cancellationToken);

            return true;
        }

     }
  }

