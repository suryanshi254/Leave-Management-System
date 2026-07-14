using System.ComponentModel.DataAnnotations;

namespace LeaveManagement.API.Models.Domain
{
    public class LeaveAuditLog
    {
        [Key]
        public Guid AuditId { get; set; }

        public Guid LeaveRequestId { get; set; }

        public string Action { get; set; } = string.Empty;

        public Guid ActionBy { get; set; }

        public DateTime ActionDate { get; set; }

        public string? Remarks { get; set; }
    }
}