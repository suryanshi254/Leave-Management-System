using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.Domain
{
    public class LeavePolicy
    {
        [Key]
        public Guid PolicyId { get; set; }

        public int AnnualQuota { get; set; }

        public int Quarter1Quota { get; set; }

        public int Quarter2Quota { get; set; }

        public int Quarter3Quota { get; set; }

        public int Quarter4Quota { get; set; }

        public bool AllowAdvanceLeave { get; set; }

        public bool CarryForwardAllowed { get; set; }

        public int MinimumLeaveDays { get; set; }
    }
}