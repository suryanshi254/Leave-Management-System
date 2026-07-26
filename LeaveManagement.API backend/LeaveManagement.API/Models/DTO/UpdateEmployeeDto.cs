using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.DTO
{
    public class UpdateEmployeeDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        public bool IsActive { get; set; }
    }
}