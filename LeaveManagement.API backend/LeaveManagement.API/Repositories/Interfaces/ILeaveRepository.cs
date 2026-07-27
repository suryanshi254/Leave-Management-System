using LeaveManagement.API.Models.Domain;

namespace LeaveManagement.API.Repositories
{
    public interface ILeaveRepository
    {
        // INSERT INTO LeaveRequests
        Task<LeaveRequest> AddAsync(LeaveRequest leaveRequest);

        // SELECT * FROM LeaveRequests WHERE UserId = @UserId
        Task<List<LeaveRequest>> GetMyLeavesAsync(Guid userId);

        // SELECT * FROM LeaveRequests WHERE RequestId = @Id
        Task<LeaveRequest?> GetByIdAsync(Guid requestId);

        // Used whenever something changes.
        Task<LeaveRequest?> UpdateAsync(LeaveRequest leaveRequest);

        // NEW - Get all leave types
        Task<List<LeaveType>> GetLeaveTypesAsync();
    }
}