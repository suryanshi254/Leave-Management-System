namespace LeaveManagement.API.Models.DTO
{
    public class EmployeeDto
    {
        public Guid UserId { get; set; }

        public string Name { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string Role { get; set; } = string.Empty;

        public decimal AvailableLeaves { get; set; }

        public decimal UsedLeaves { get; set; }

        public bool IsActive { get; set; }
    }
}