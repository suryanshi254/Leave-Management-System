using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.Domain
{
    public class LeaveBalance
    {
        [Key]
        public Guid BalanceId { get; set; }

        public Guid UserId { get; set; }

        public decimal AvailableLeaves { get; set; }

        public decimal UsedLeaves { get; set; }

        public int CurrentQuarter { get; set; }

        // Navigation Property
        public User User { get; set; } = null!;
    }
}
