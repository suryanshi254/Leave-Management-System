using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.DTO
{
    public class CreateLeaveRequestDto
    {
        [Required]
        public Guid LeaveTypeId { get; set; }

        [Required]
        public DateOnly StartDate { get; set; }

        [Required]
        public DateOnly EndDate { get; set; }

        [Required]
        public string DayType { get; set; } = string.Empty;

        public string? HalfDaySession { get; set; }

        [Required]
        [MaxLength(500)]
        public string Reason { get; set; } = string.Empty;
    }
}