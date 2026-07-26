namespace LeaveManagement.API.Models.DTO
{
    public class ReportDto
    {
        public int TotalEmployees { get; set; }

        public int ActiveEmployees { get; set; }

        public int InactiveEmployees { get; set; }

        public int PendingRequests { get; set; }

        public int ApprovedRequests { get; set; }

        public int RejectedRequests { get; set; }

        public int TotalHolidays { get; set; }

        public int AnnualLeaves { get; set; }
    }
}