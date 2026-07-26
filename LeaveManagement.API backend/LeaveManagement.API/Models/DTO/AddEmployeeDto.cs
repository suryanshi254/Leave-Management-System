using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.DTO
{
    public class AddEmployeeDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;

        [Required]
        public Guid RoleId { get; set; }
    }
}