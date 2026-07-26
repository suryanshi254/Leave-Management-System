namespace LeaveManagement.API.Models.DTO
{
    public class LeaveBalanceDto
    {
        public Guid UserId { get; set; }

        public string EmployeeName { get; set; } = string.Empty;

        public decimal AvailableLeaves { get; set; }

        public decimal UsedLeaves { get; set; }

        public int CurrentQuarter { get; set; }
    }
}