using LeaveManagement.API.Models.DTO;

namespace LeaveManagement.API.Services.Interfaces
{
    public interface IHRService
    {
        // Employee
        Task<List<EmployeeDto>> GetAllEmployeesAsync();
        Task<EmployeeDto> AddEmployeeAsync(AddEmployeeDto dto);
        Task<EmployeeDto?> UpdateEmployeeAsync(Guid userId, UpdateEmployeeDto dto);
        Task<bool> DeleteEmployeeAsync(Guid userId);

        // Holiday
        Task<List<HolidayDto>> GetAllHolidaysAsync();
        Task<HolidayDto> AddHolidayAsync(AddHolidayDto dto);
        Task<bool> DeleteHolidayAsync(Guid holidayId);

        // Leave Policy
        Task<LeavePolicyDto?> GetLeavePolicyAsync();
        Task<LeavePolicyDto> UpdateLeavePolicyAsync(UpdateLeavePolicyDto dto);

        // Reports
        Task<ReportDto> GetReportAsync();

        // Leave Balance
        Task<List<LeaveBalanceDto>> GetAllLeaveBalancesAsync();
        Task UnlockQuarterAsync(int quarter);

        // Dashboard
        Task<List<LeaveRequestDto>> GetRecentLeaveRequestsAsync();
    }
}