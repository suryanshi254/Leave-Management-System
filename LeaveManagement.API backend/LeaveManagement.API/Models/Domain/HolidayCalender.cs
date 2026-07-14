using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.Domain
{
    public class HolidayCalendar
    {
        [Key]
        public Guid HolidayId { get; set; }

        public DateOnly HolidayDate { get; set; }

        public string HolidayName { get; set; } = string.Empty;
    }
}