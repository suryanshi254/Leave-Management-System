using LeaveManagement.API.Data;
using LeaveManagement.API.Models.Domain;
using LeaveManagement.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace LeaveManagement.API.Repositories
{
    public class ManagerRepository : IManagerRepository
    {
        private readonly ApplicationDbContext dbContext;

        public ManagerRepository(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        public async Task<List<LeaveRequest>> GetPendingLeavesAsync()
        {
            return await dbContext.LeaveRequests
                .Include(lr => lr.User)
                .Include(lr => lr.LeaveType)
                .Where(lr => lr.Status == "Pending")
                .OrderBy(lr => lr.StartDate)
                .ToListAsync();
        }

        public async Task<LeaveRequest?> GetByIdAsync(Guid requestId)
        {
            return await dbContext.LeaveRequests
                .Include(lr => lr.User)
                .Include(lr => lr.LeaveType)
                .FirstOrDefaultAsync(lr => lr.RequestId == requestId);
        }

        public async Task<LeaveBalance?> GetLeaveBalanceAsync(Guid userId)
        {
            return await dbContext.LeaveBalances
                .FirstOrDefaultAsync(lb => lb.UserId == userId);
        }

        public async Task UpdateLeaveRequestAsync(LeaveRequest leaveRequest)
        {
            dbContext.LeaveRequests.Update(leaveRequest);
            await dbContext.SaveChangesAsync();
        }

        public async Task UpdateLeaveBalanceAsync(LeaveBalance leaveBalance)
        {
            dbContext.LeaveBalances.Update(leaveBalance);
            await dbContext.SaveChangesAsync();
        }
        public async Task<List<LeaveRequest>> GetApprovedLeavesAsync()
        {
            return await dbContext.LeaveRequests
                .Include(l => l.User)
                .Include(l => l.LeaveType)
                .Where(l => l.Status == "Approved")
                .OrderBy(l => l.StartDate)
                .ToListAsync();
        }
    }
}