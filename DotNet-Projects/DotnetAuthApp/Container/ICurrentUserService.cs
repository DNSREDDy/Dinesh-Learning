namespace DotnetAuthApp.Container
{
    public interface ICurrentUserService
    {
        public string? GetUserId();
    }
}
