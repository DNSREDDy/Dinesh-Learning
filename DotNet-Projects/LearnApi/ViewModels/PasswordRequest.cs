namespace DotnetAuthApp.ViewModels
{
    public class ConfirmPasswordRequest
    {
        public string? userid { get; set; }
        public string? UserName { get; set; }
        public string? OtpText { get; set; }
    }

    public class ResetPasswordRequest
    {
        public string? UserName { get; set; }
        public string? OldPassword { get; set; }
        public string? NewPassword { get; set; }
    }

    public class ForgotPasswordRequest
    {
        public string? EmailID { get; set; }
        public string? OtpText { get; set; }
        public string? NewPassword { get; set; }
    }
}
