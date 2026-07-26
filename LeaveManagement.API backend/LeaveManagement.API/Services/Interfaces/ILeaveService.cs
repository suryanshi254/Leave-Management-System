using LeaveManagement.API.Models.DTO;

namespace LeaveManagement.API.Services
{
    public interface ILeaveService
    {
        //This will validate, calculate leave days, create entity,save, return response DTO
        Task<LeaveRequestDto> ApplyLeaveAsync(
            CreateLeaveRequestDto createLeaveRequestDto,
            Guid userId);
        Task<List<LeaveRequestDto>> GetMyLeavesAsync(Guid userId);
        //Gets the logged-in employee's leave history
        public Task<List<LeaveRequestDto>> GetLeavesAsync(Guid userId){
            throw new NotImplementedException();
        }

        //true: cancelled successfully
        //false: request not found or cannot be cancelled
        public Task<bool> CancelLeaveAsync(Guid requestId, Guid userId)
        {
            throw new NotImplementedException();
        }

    }
}