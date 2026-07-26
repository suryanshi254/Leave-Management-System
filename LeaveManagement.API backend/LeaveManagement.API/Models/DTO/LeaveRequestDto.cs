namespace LeaveManagement.API.Models.DTO
{
    public class LeaveRequestDto
    {
        public Guid RequestId { get; set; }
        public Guid UserId { get; set; }

        public string EmployeeName { get; set; } = string.Empty;

        public string EmployeeEmail { get; set; } = string.Empty;

        public Guid LeaveTypeId { get; set; }
        public string LeaveType { get; set; } = string.Empty;

        public DateOnly StartDate { get; set; }

        public DateOnly EndDate { get; set; }

        public decimal NoOfDays { get; set; }
        public string DayType { get; set; } = string.Empty;

        public string? HalfDaySession { get; set; }


        public string Reason { get; set; } = string.Empty;

        public string Status { get; set; } = string.Empty;
    }
}