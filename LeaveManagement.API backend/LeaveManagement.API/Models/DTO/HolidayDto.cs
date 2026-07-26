namespace LeaveManagement.API.Models.DTO
{
    public class HolidayDto
    {
        public Guid HolidayId { get; set; }

        public DateOnly HolidayDate { get; set; }

        public string HolidayName { get; set; } = string.Empty;
    }
}