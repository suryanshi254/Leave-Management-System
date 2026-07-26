using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.DTO
{
    public class UpdateLeavePolicyDto
    {
        [Required]
        public int AnnualLeaves { get; set; }

        [Required]
        public int Quarter1Leaves { get; set; }

        [Required]
        public int Quarter2Leaves { get; set; }

        [Required]
        public int Quarter3Leaves { get; set; }

        [Required]
        public int Quarter4Leaves { get; set; }

        public bool HalfDayAllowed { get; set; }
    }
}