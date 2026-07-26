using LeaveManagement.API.Models.Domain;

namespace LeaveManagement.API.Repositories.Interfaces
{
    public interface IManagerRepository
    {
        //GET /api/Manager/PendingLeaves
        Task<List<LeaveRequest>> GetPendingLeavesAsync();

        //used for approve/reject
        Task<LeaveRequest?> GetByIdAsync(Guid requestId);

        Task<LeaveBalance?> GetLeaveBalanceAsync(Guid userId);

        // updates pending->Approved or Pending->Rejected
        Task UpdateLeaveRequestAsync(LeaveRequest leaveRequest);

        Task UpdateLeaveBalanceAsync(LeaveBalance leaveBalance);
        Task<List<LeaveRequest>> GetApprovedLeavesAsync();
    }
}