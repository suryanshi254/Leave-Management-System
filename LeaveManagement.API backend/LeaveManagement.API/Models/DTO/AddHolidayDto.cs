using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.DTO
{
    public class AddHolidayDto
    {
        [Required]
        public DateOnly HolidayDate { get; set; }

        [Required]
        public string HolidayName { get; set; } = string.Empty;
    }
}