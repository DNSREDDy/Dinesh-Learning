using System.Runtime.CompilerServices;

namespace DotnetAuthApp.Extensions
{
    public static class AuthExtensions
    {
        public static WebApplication AuthMiddleware(this WebApplication app)
        {
            app.UseAuthentication();
            app.UseAuthorization();
            return app;
        }

    }
}
