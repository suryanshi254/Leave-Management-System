using LeaveManagement.API.Models.Domain;

namespace LeaveManagement.API.Repositories.Interfaces
{
    public interface IHRRepository
    {
        // Employee
        Task<List<User>> GetAllEmployeesAsync();
        Task<User?> GetByIdAsync(Guid userId);
        Task<User> AddEmployeeAsync(User user);
        Task<User?> GetUserByEmailAsync(string email);
        Task<LeaveBalance> AddLeaveBalanceAsync(LeaveBalance leaveBalance);
        Task<User?> UpdateEmployeeAsync(User user);
        Task<User?> DeleteEmployeeAsync(Guid userId);
        Task<LeaveBalance?> GetLeaveBalanceByUserIdAsync(Guid userId);

        // Holiday
        Task<List<HolidayCalendar>> GetAllHolidaysAsync();
        Task<HolidayCalendar> AddHolidayAsync(HolidayCalendar holiday);
        Task<HolidayCalendar?> GetHolidayByIdAsync(Guid holidayId);
        Task<HolidayCalendar?> DeleteHolidayAsync(Guid holidayId);

        // Leave Policy
        Task<LeavePolicy?> GetLeavePolicyAsync();
        Task<LeavePolicy> AddLeavePolicyAsync(LeavePolicy leavePolicy);
        Task<LeavePolicy?> UpdateLeavePolicyAsync(LeavePolicy leavePolicy);

        // Dashboard / Reports
        Task<int> GetTotalEmployeesAsync();
        Task<int> GetActiveEmployeesAsync();
        Task<int> GetInactiveEmployeesAsync();
        Task<int> GetPendingRequestsAsync();
        Task<int> GetApprovedRequestsAsync();
        Task<int> GetRejectedRequestsAsync();
        Task<int> GetTotalHolidaysAsync();

        // NEW
        Task<List<LeaveRequest>> GetRecentLeaveRequestsAsync();

        // Leave Balance
        Task<List<LeaveBalance>> GetAllLeaveBalancesAsync();
        Task<User?> GetUserAsync(Guid userId);
        Task<List<LeaveBalance>> GetAllLeaveBalancesForUnlockAsync();
        Task UpdateLeaveBalanceAsync(LeaveBalance leaveBalance);
    }
}