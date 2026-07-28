using LeaveManagement.API.Models.Domain;
using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Repositories;
using LeaveManagement.API.Repositories.Interfaces;
using LeaveManagement.API.Services.Interfaces;

namespace LeaveManagement.API.Services.Implementations
{
    public class HRService : IHRService
    {
        private readonly IHRRepository hrRepository;

        public HRService(IHRRepository hrRepository)
        {
            this.hrRepository = hrRepository;
        }

        public async Task<List<EmployeeDto>> GetAllEmployeesAsync()
        {
            var employees = await hrRepository.GetAllEmployeesAsync();

            var employeeDtos = new List<EmployeeDto>();

            foreach (var employee in employees)
            {
                var leaveBalance = await hrRepository.GetLeaveBalanceByUserIdAsync(employee.UserId);

                employeeDtos.Add(new EmployeeDto
                {
                    UserId = employee.UserId,
                    Name = employee.Name,
                    Email = employee.Email,
                    Role = employee.Role.RoleName,
                    AvailableLeaves = leaveBalance?.AvailableLeaves ?? 0,
                    UsedLeaves = leaveBalance?.UsedLeaves ?? 0,
                    IsActive = employee.IsActive
                });
            }

            return employeeDtos;
        }
        public async Task<EmployeeDto> AddEmployeeAsync(AddEmployeeDto dto)
        {
            var existingUser = await hrRepository.GetUserByEmailAsync(dto.Email);

            if (existingUser != null)
            {
                throw new Exception("Employee with this email already exists.");
            }

            var user = new User
            {
                UserId = Guid.NewGuid(),
                Name = dto.Name,
                Email = dto.Email,
                PasswordHash = dto.Password, // We'll hash this later
                RoleId = dto.RoleId,
                IsActive = true
            };

            var createdUser = await hrRepository.AddEmployeeAsync(user);

            var leaveBalance = new LeaveBalance
            {
                BalanceId = Guid.NewGuid(),
                UserId = createdUser.UserId,
                AvailableLeaves = 4,
                UsedLeaves = 0,
                CurrentQuarter = 1
            };

            await hrRepository.AddLeaveBalanceAsync(leaveBalance);

            return new EmployeeDto
            {
                UserId = createdUser.UserId,
                Name = createdUser.Name,
                Email = createdUser.Email,
                Role = "",
                AvailableLeaves = leaveBalance.AvailableLeaves,
                UsedLeaves = leaveBalance.UsedLeaves,
                IsActive = createdUser.IsActive
            };
        }
        public async Task<EmployeeDto?> UpdateEmployeeAsync(Guid userId, UpdateEmployeeDto dto)
        {
            var user = await hrRepository.GetByIdAsync(userId);

            if (user == null)
            {
                return null;
            }

            user.Name = dto.Name;
            user.Email = dto.Email;
            user.IsActive = dto.IsActive;

            var updatedUser = await hrRepository.UpdateEmployeeAsync(user);

            var leaveBalance = await hrRepository.GetLeaveBalanceByUserIdAsync(user.UserId);

            return new EmployeeDto
            {
                UserId = updatedUser!.UserId,
                Name = updatedUser.Name,
                Email = updatedUser.Email,
                Role = updatedUser.Role.RoleName,
                AvailableLeaves = leaveBalance?.AvailableLeaves ?? 0,
                UsedLeaves = leaveBalance?.UsedLeaves ?? 0,
                IsActive = updatedUser.IsActive
            };
        }
        public async Task<bool> DeleteEmployeeAsync(Guid userId)
        {
            var user = await hrRepository.GetByIdAsync(userId);

            if (user == null)
            {
                return false;
            }

            user.IsActive = false;

            await hrRepository.UpdateEmployeeAsync(user);

            return true;
        }

        public async Task<List<HolidayDto>> GetAllHolidaysAsync()
        {
            var holidays = await hrRepository.GetAllHolidaysAsync();

            return holidays.Select(h => new HolidayDto
            {
                HolidayId = h.HolidayId,
                HolidayDate = h.HolidayDate,
                HolidayName = h.HolidayName
            }).ToList();
        }

        public async Task<HolidayDto> AddHolidayAsync(AddHolidayDto dto)
        {
            var holiday = new HolidayCalendar
            {
                HolidayId = Guid.NewGuid(),
                HolidayDate = dto.HolidayDate,
                HolidayName = dto.HolidayName
            };

            var createdHoliday = await hrRepository.AddHolidayAsync(holiday);

            return new HolidayDto
            {
                HolidayId = createdHoliday.HolidayId,
                HolidayDate = createdHoliday.HolidayDate,
                HolidayName = createdHoliday.HolidayName
            };
        }

        public async Task<bool> DeleteHolidayAsync(Guid holidayId)
        {
            var deletedHoliday = await hrRepository.DeleteHolidayAsync(holidayId);

            return deletedHoliday != null;
        }

        public async Task<LeavePolicyDto?> GetLeavePolicyAsync()
        {
            var policy = await hrRepository.GetLeavePolicyAsync();

            if (policy == null)
            {
                return null;
            }

            return new LeavePolicyDto
            {
                PolicyId = policy.PolicyId,
                AnnualLeaves = policy.AnnualLeaves,
                Quarter1Leaves = policy.Quarter1Leaves,
                Quarter2Leaves = policy.Quarter2Leaves,
                Quarter3Leaves = policy.Quarter3Leaves,
                Quarter4Leaves = policy.Quarter4Leaves,
                HalfDayAllowed = policy.HalfDayAllowed,
                IsActive = policy.IsActive
            };
        }
        public async Task<LeavePolicyDto> UpdateLeavePolicyAsync(UpdateLeavePolicyDto dto)
        {
            var policy = await hrRepository.GetLeavePolicyAsync();

            if (policy == null)
            {
                policy = new LeavePolicy
                {
                    PolicyId = Guid.NewGuid(),
                    IsActive = true
                };

                policy.AnnualLeaves = dto.AnnualLeaves;
                policy.Quarter1Leaves = dto.Quarter1Leaves;
                policy.Quarter2Leaves = dto.Quarter2Leaves;
                policy.Quarter3Leaves = dto.Quarter3Leaves;
                policy.Quarter4Leaves = dto.Quarter4Leaves;
                policy.HalfDayAllowed = dto.HalfDayAllowed;

                await hrRepository.AddLeavePolicyAsync(policy);
            }
            else
            {
                policy.AnnualLeaves = dto.AnnualLeaves;
                policy.Quarter1Leaves = dto.Quarter1Leaves;
                policy.Quarter2Leaves = dto.Quarter2Leaves;
                policy.Quarter3Leaves = dto.Quarter3Leaves;
                policy.Quarter4Leaves = dto.Quarter4Leaves;
                policy.HalfDayAllowed = dto.HalfDayAllowed;

                await hrRepository.UpdateLeavePolicyAsync(policy);
            }

            return new LeavePolicyDto
            {
                PolicyId = policy.PolicyId,
                AnnualLeaves = policy.AnnualLeaves,
                Quarter1Leaves = policy.Quarter1Leaves,
                Quarter2Leaves = policy.Quarter2Leaves,
                Quarter3Leaves = policy.Quarter3Leaves,
                Quarter4Leaves = policy.Quarter4Leaves,
                HalfDayAllowed = policy.HalfDayAllowed,
                IsActive = policy.IsActive
            };
        }
        public async Task<ReportDto> GetReportAsync()
        {
            var policy = await hrRepository.GetLeavePolicyAsync();

            return new ReportDto
            {
                TotalEmployees = await hrRepository.GetTotalEmployeesAsync(),

                ActiveEmployees = await hrRepository.GetActiveEmployeesAsync(),

                InactiveEmployees = await hrRepository.GetInactiveEmployeesAsync(),

                PendingRequests = await hrRepository.GetPendingRequestsAsync(),

                ApprovedRequests = await hrRepository.GetApprovedRequestsAsync(),

                RejectedRequests = await hrRepository.GetRejectedRequestsAsync(),

                TotalHolidays = await hrRepository.GetTotalHolidaysAsync(),

                AnnualLeaves = policy?.AnnualLeaves ?? 0
            };
        }
        public async Task<List<LeaveBalanceDto>> GetAllLeaveBalancesAsync()
        {
            var balances = await hrRepository.GetAllLeaveBalancesAsync();

            var result = new List<LeaveBalanceDto>();

            foreach (var balance in balances)
            {
                var user = await hrRepository.GetUserAsync(balance.UserId);

                result.Add(new LeaveBalanceDto
                {
                    UserId = balance.UserId,
                    EmployeeName = user?.Name ?? "Unknown",
                    AvailableLeaves = balance.AvailableLeaves,
                    UsedLeaves = balance.UsedLeaves,
                    CurrentQuarter = balance.CurrentQuarter
                });
            }

            return result;
        }
        public async Task UnlockQuarterAsync(int quarter)
        {
            var balances = await hrRepository.GetAllLeaveBalancesForUnlockAsync();

            decimal leavesToAdd = quarter switch
            {
                1 => 4m,
                2 => 2m,
                3 => 2m,
                4 => 2m,
                _ => throw new Exception("Invalid quarter.")
            };

            foreach (var balance in balances)
            {
                // Skip if this quarter has already been unlocked
                if (balance.CurrentQuarter >= quarter)
                    continue;

                balance.AvailableLeaves += leavesToAdd;
                balance.CurrentQuarter = quarter;

                await hrRepository.UpdateLeaveBalanceAsync(balance);
            }
        }
        public async Task<List<LeaveRequestDto>> GetRecentLeaveRequestsAsync()
        {
            var leaveRequests = await hrRepository.GetRecentLeaveRequestsAsync();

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
    }
}