using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.Domain
{
    public class LeavePolicy
    {
        [Key]
        public Guid PolicyId { get; set; }

        public int AnnualLeaves { get; set; }

        public int Quarter1Leaves { get; set; }

        public int Quarter2Leaves { get; set; }

        public int Quarter3Leaves { get; set; }

        public int Quarter4Leaves { get; set; }

        public bool HalfDayAllowed { get; set; }

        public bool IsActive { get; set; }
    }
}