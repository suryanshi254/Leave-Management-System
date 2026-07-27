using LeaveManagement.API.Data;
using LeaveManagement.API.Models.Domain;
using Microsoft.EntityFrameworkCore;

namespace LeaveManagement.API.Repositories
{
    public class LeaveRepository : ILeaveRepository
    {
        private readonly ApplicationDbContext dbContext;

        public LeaveRepository(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        public async Task<LeaveRequest> AddAsync(LeaveRequest leaveRequest)
        {
            await dbContext.LeaveRequests.AddAsync(leaveRequest);
            await dbContext.SaveChangesAsync();

            return leaveRequest;
        }

        public async Task<List<LeaveRequest>> GetMyLeavesAsync(Guid userId)
        {
            return await dbContext.LeaveRequests
                .Include(lr => lr.LeaveType)
                .Where(lr => lr.UserId == userId)
                .OrderByDescending(lr => lr.StartDate)
                .ToListAsync();
        }

        public async Task<LeaveRequest?> GetByIdAsync(Guid requestId)
        {
            return await dbContext.LeaveRequests
                .Include(lr => lr.LeaveType)
                .FirstOrDefaultAsync(lr => lr.RequestId == requestId);
        }

        public async Task<LeaveRequest?> UpdateAsync(LeaveRequest leaveRequest)
        {
            dbContext.LeaveRequests.Update(leaveRequest);
            await dbContext.SaveChangesAsync();

            return leaveRequest;
        }

        // NEW METHOD
        public async Task<List<LeaveType>> GetLeaveTypesAsync()
        {
            return await dbContext.LeaveTypes
                .OrderBy(lt => lt.Name)
                .ToListAsync();
        }
    }
}