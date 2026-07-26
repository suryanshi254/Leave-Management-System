namespace LeaveManagement.API.Models.DTO
{
    public class TeamCalendarDto
    {
        public string EmployeeName { get; set; } = string.Empty;

        public string LeaveType { get; set; } = string.Empty;

        public DateOnly StartDate { get; set; }

        public DateOnly EndDate { get; set; }

        public string Status { get; set; } = string.Empty;
    }
}