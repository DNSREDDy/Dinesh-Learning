using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations.Schema;

namespace DotnetAuthApp.Repos.Models
{
    public class UserRoles : IdentityUserRole<string>
    {
        [Column(Order = 0)]
        public string? UserName { get; set; }

        [Column(Order = 1)]
        public string? RoleName { get; set;}
        public DateTime? CreatedAt { get; set; }
        public DateTime? UpdatedAt { get;set; }
        public string? Discriminator { get; set; }

     //   public string? CreatedBy { get; set; }
    }
}
