using LeaveManagement.API.Models.DTO;

namespace LeaveManagement.API.Services.Interfaces
{
    public interface IManagerService
    {
        Task<List<LeaveRequestDto>> GetPendingLeavesAsync();

        Task<bool> ApproveLeaveAsync(
            Guid requestId,
            Guid managerId,
            ApproveLeaveDto dto);

        Task<bool> RejectLeaveAsync(Guid requestId, Guid managerId, ApproveLeaveDto dto);
        Task<List<TeamCalendarDto>> GetTeamCalendarAsync();
    }
}
