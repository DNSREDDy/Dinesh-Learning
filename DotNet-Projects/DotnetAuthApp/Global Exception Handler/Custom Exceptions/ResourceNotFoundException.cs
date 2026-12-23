namespace DotnetAuthApp.Global_Exception_Handler.Custom_Exceptions
{
    public class ResourceNotFoundException : Exception
    {
        public ResourceNotFoundException(string message) : base(message) { }
    }
}
