using Microsoft.AspNetCore.Identity;

namespace DotnetAuthApp.Repos.Models
{
    public class Role : IdentityRole
    {
        public DateTime CreateAt { get; set; }
        public DateTime UpdateAt { get; set; }
    }
}
