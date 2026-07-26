using LeaveManagement.API.Data;
using LeaveManagement.API.Models.Domain;
using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Repositories;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace LeaveManagement.API.Services
{
    public class LeaveService : ILeaveService
    {
        private readonly ILeaveRepository leaveRepository;
        private readonly ApplicationDbContext dbContext;

        public LeaveService(
            ILeaveRepository leaveRepository,
            ApplicationDbContext dbContext)
        {
            this.leaveRepository = leaveRepository;
            this.dbContext = dbContext;
        }

        public async Task<LeaveRequestDto> ApplyLeaveAsync(
            CreateLeaveRequestDto createLeaveRequestDto,
            Guid userId)
        {
            var user = await dbContext.Users.FirstOrDefaultAsync(u => u.UserId == userId);

            if (user == null)
            {
                throw new Exception("User not found.");
            }
            var leaveType = await dbContext.LeaveTypes.FirstOrDefaultAsync(lt => lt.LeaveTypeId == createLeaveRequestDto.LeaveTypeId);

            if (leaveType == null)
            {
                throw new Exception("Invalid leave type.");
            }
            if (createLeaveRequestDto.StartDate < DateOnly.FromDateTime(DateTime.Today))
            {
                throw new Exception("Leave cannot be applied for past dates.");
            }

            if (createLeaveRequestDto.EndDate < createLeaveRequestDto.StartDate)
            {
                throw new Exception("End date cannot be before start date.");
            }

            decimal numberOfDays;
            if (createLeaveRequestDto.DayType.Equals("Half Day", StringComparison.OrdinalIgnoreCase))
            {
                numberOfDays = 0.5m;
            }else{
                numberOfDays = (decimal)(createLeaveRequestDto.EndDate.DayNumber -
                                         createLeaveRequestDto.StartDate.DayNumber + 1);
            }
            var leaveBalance = await dbContext.LeaveBalances.FirstOrDefaultAsync(lb => lb.UserId == userId);
            if (leaveBalance == null)
            {
                throw new Exception("Leave balance not found.");
            }
            if (leaveBalance.AvailableLeaves < numberOfDays)
            {
                throw new Exception("Insufficient leave balance.");
            }
            //Create LeaveRequest entity
            var leaveRequest = new LeaveRequest
            {
                RequestId = Guid.NewGuid(),
                UserId = userId,
                LeaveTypeId = createLeaveRequestDto.LeaveTypeId,
                StartDate = createLeaveRequestDto.StartDate,
                EndDate = createLeaveRequestDto.EndDate,
                DayType = createLeaveRequestDto.DayType,
                HalfDaySession = createLeaveRequestDto.HalfDaySession,
                NoOfDays = numberOfDays,
                Reason = createLeaveRequestDto.Reason,
                Status = "Pending"
            };
            var savedLeaveRequest = await leaveRepository.AddAsync(leaveRequest);
            return new LeaveRequestDto
            {
                RequestId = savedLeaveRequest.RequestId,
                LeaveType = leaveType.Name,
                StartDate = savedLeaveRequest.StartDate,
                EndDate = savedLeaveRequest.EndDate,
                DayType = savedLeaveRequest.DayType,
                HalfDaySession = savedLeaveRequest.HalfDaySession,
                NoOfDays = savedLeaveRequest.NoOfDays,
                Reason = savedLeaveRequest.Reason,
                Status = savedLeaveRequest.Status
            };
        }

        public async Task<List<LeaveRequestDto>> GetMyLeavesAsync(Guid userId)
        {
            var leaveRequests = await leaveRepository.GetMyLeavesAsync(userId);

            return leaveRequests.Select(lr => new LeaveRequestDto
            {
                RequestId = lr.RequestId,
                LeaveType = lr.LeaveType.Name,
                StartDate = lr.StartDate,
                EndDate = lr.EndDate,
                DayType = lr.DayType,
                HalfDaySession = lr.HalfDaySession,
                NoOfDays = lr.NoOfDays,
                Reason = lr.Reason,
                Status = lr.Status
            }).ToList();
        }

        public async Task<bool> CancelLeaveAsync(Guid requestId, Guid userId)
        {
            // Step 1: Fetch the leave request
            var leaveRequest = await leaveRepository.GetByIdAsync(requestId);

            // Step 2: Check if it exists
            if (leaveRequest == null)
            {
                return false;
            }

            // Step 3: Ensure the logged-in user owns this request
            if (leaveRequest.UserId != userId)
            {
                throw new Exception("You can only cancel your own leave request.");
            }

            // Step 4: Only pending requests can be cancelled
            if (!leaveRequest.Status.Equals("Pending", StringComparison.OrdinalIgnoreCase))
            {
                throw new Exception("Only pending leave requests can be cancelled.");
            }

            // Step 5: Update status
            leaveRequest.Status = "Cancelled";

            // Step 6: Save changes
            await leaveRepository.UpdateAsync(leaveRequest);

            return true;
        }
    }
}