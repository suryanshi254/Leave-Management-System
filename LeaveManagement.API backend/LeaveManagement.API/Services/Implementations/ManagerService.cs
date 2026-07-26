using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Repositories.Interfaces;
using LeaveManagement.API.Services.Interfaces;

namespace LeaveManagement.API.Services
{
    public class ManagerService : IManagerService
    {
        private readonly IManagerRepository managerRepository;

        public ManagerService(IManagerRepository managerRepository)
        {
            this.managerRepository = managerRepository;
        }

        public async Task<List<LeaveRequestDto>> GetPendingLeavesAsync()
        {
            var leaveRequests = await managerRepository.GetPendingLeavesAsync();

            return leaveRequests.Select(lr => new LeaveRequestDto
            {
                RequestId = lr.RequestId,
                UserId = lr.UserId,
                EmployeeName = lr.User.Name,
                EmployeeEmail = lr.User.Email,
                LeaveTypeId = lr.LeaveTypeId,
                LeaveType = lr.LeaveType.Name,
                StartDate = lr.StartDate,
                EndDate = lr.EndDate,
                NoOfDays = lr.NoOfDays,
                DayType = lr.DayType,
                Reason = lr.Reason,
                Status = lr.Status
            }).ToList();
        }

        public async Task<bool> ApproveLeaveAsync(Guid requestId, Guid managerId, ApproveLeaveDto dto)
        {
            var leaveRequest = await managerRepository.GetByIdAsync(requestId);

            // Check if the request exists
            if (leaveRequest == null)
            {
                throw new Exception("Leave request not found.");
            }

            // Check if it is still pending
            if (!leaveRequest.Status.Equals("Pending", StringComparison.OrdinalIgnoreCase))
            {
                throw new Exception("Only pending leave requests can be approved.");
            }
            // Get the employee's leave balance
            var leaveBalance = await managerRepository.GetLeaveBalanceAsync(leaveRequest.UserId);

            // Check if leave balance exists
            if (leaveBalance == null)
            {
                throw new Exception("Leave balance not found.");
            }

            // Deduct approved leave days
            leaveBalance.AvailableLeaves -= leaveRequest.NoOfDays;
            leaveBalance.UsedLeaves += leaveRequest.NoOfDays;
            // Update leave request
            leaveRequest.Status = "Approved";
            leaveRequest.ApprovedBy = managerId;
            leaveRequest.ApprovedOn = DateTime.UtcNow;
            leaveRequest.Remarks = dto.Remarks;

            await managerRepository.UpdateLeaveBalanceAsync(leaveBalance);
            await managerRepository.UpdateLeaveRequestAsync(leaveRequest);

            return true;
        }

        public async Task<bool> RejectLeaveAsync(Guid requestId, Guid managerId, ApproveLeaveDto dto)
        {
            // Get the leave request
            var leaveRequest = await managerRepository.GetByIdAsync(requestId);

            // Check if the request exists
            if (leaveRequest == null)
            {
                throw new Exception("Leave request not found.");
            }

            // Check if it is still pending
            if (!leaveRequest.Status.Equals("Pending", StringComparison.OrdinalIgnoreCase))
            {
                throw new Exception("Only pending leave requests can be rejected.");
            }

            // Update leave request
            leaveRequest.Status = "Rejected";
            leaveRequest.ApprovedBy = managerId;
            leaveRequest.ApprovedOn = DateTime.UtcNow;
            leaveRequest.Remarks = dto.Remarks;

            // Save changes
            await managerRepository.UpdateLeaveRequestAsync(leaveRequest);

            return true;
        }
        public async Task<List<TeamCalendarDto>> GetTeamCalendarAsync()
        {
            var leaves = await managerRepository.GetApprovedLeavesAsync();

            return leaves.Select(l => new TeamCalendarDto
            {
                EmployeeName = l.User.Name,
                LeaveType = l.LeaveType.Name,
                StartDate = l.StartDate,
                EndDate = l.EndDate,
                Status = l.Status
            }).ToList();

        }
    }
}