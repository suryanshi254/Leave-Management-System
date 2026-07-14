using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.Domain
{
    public class LeaveRequest
    {
        [Key]
        public Guid RequestId { get; set; }
        public Guid UserId { get; set; }
        public Guid LeaveTypeId { get; set; }
        public DateOnly StartDate { get; set; }
        public DateOnly EndDate { get; set; }
        public string DayType { get; set; } = string.Empty;
        public string? HalfDaySession { get; set; }
        public decimal NoOfDays { get; set; }
        public string Reason { get; set; } = string.Empty;
        public string Status { get; set; } = "Pending";
        public Guid? ApprovedBy { get; set; }
        public DateTime? ApprovedOn { get; set; }
        public string? Remarks { get; set; }
        // Navigation Properties
        public User User { get; set; } = null!;
        public LeaveType LeaveType { get; set; } = null!;
    }
}