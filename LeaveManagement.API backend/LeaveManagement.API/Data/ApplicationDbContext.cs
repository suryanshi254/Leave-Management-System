//this class will connect project to sql server and exposes tables.
using LeaveManagement.API.Models.Domain;
using Microsoft.EntityFrameworkCore;
namespace LeaveManagement.API.Data
{

    public class ApplicationDbContext:DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options): base(options)
        { 
        }
        public DbSet<User> Users { get; set; }
        public DbSet<Role> Roles { get; set; }
        public DbSet<LeaveType> LeaveTypes { get; set; }
        public DbSet<LeaveRequest> LeaveRequests { get; set; }
        public DbSet<LeavePolicy> LeavePolicies { get; set; }
        public DbSet<LeaveBalance> LeaveBalances { get; set; }
        public DbSet<HolidayCalendar> HolidayCalendars { get; set; }
        public DbSet<LeaveAuditLog> LeaveAuditLogs { get; set; }
        public DbSet<LeavePolicy> LeavePolicy { get; set; }
    }
}
