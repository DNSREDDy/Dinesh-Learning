namespace DotnetAuthApp.ViewModels
{
    public class ErrorResponse
    {

        public string? ExceptionType { get; set; }
        public int StatusCode { get; set; }
        public string? Message { get; set; }
        public string? context { get; set; }
    }
}
