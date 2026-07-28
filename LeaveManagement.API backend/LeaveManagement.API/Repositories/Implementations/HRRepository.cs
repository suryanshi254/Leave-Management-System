using LeaveManagement.API.Data;
using LeaveManagement.API.Models.Domain;
using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace LeaveManagement.API.Repositories
{
    public class HRRepository : IHRRepository
    {
        private readonly ApplicationDbContext dbContext;

        public HRRepository(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        // ===========================
        // Employee Methods
        // ===========================

        public async Task<List<User>> GetAllEmployeesAsync()
        {
            return await dbContext.Users
                .Include(u => u.Role)
                .Where(u => u.Role.RoleName == "Employee")
                .OrderBy(u => u.Name)
                .ToListAsync();
        }

        public async Task<User?> GetByIdAsync(Guid userId)
        {
            return await dbContext.Users
                .Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.UserId == userId);
        }

        public async Task<User> AddEmployeeAsync(User user)
        {
            await dbContext.Users.AddAsync(user);
            await dbContext.SaveChangesAsync();

            return user;
        }

        public async Task<User?> GetUserByEmailAsync(string email)
        {
            return await dbContext.Users
                .FirstOrDefaultAsync(u => u.Email == email);
        }

        public async Task<LeaveBalance> AddLeaveBalanceAsync(LeaveBalance leaveBalance)
        {
            await dbContext.LeaveBalances.AddAsync(leaveBalance);
            await dbContext.SaveChangesAsync();

            return leaveBalance;
        }

        public async Task<User?> UpdateEmployeeAsync(User user)
        {
            dbContext.Users.Update(user);
            await dbContext.SaveChangesAsync();

            return user;
        }

        public async Task<User?> DeleteEmployeeAsync(Guid userId)
        {
            var user = await dbContext.Users.FirstOrDefaultAsync(u => u.UserId == userId);

            if (user == null)
                return null;

            dbContext.Users.Remove(user);
            await dbContext.SaveChangesAsync();

            return user;
        }

        public async Task<LeaveBalance?> GetLeaveBalanceByUserIdAsync(Guid userId)
        {
            return await dbContext.LeaveBalances
                .FirstOrDefaultAsync(lb => lb.UserId == userId);
        }

        // ===========================
        // Holiday Methods
        // ===========================
        public async Task<List<HolidayCalendar>> GetAllHolidaysAsync()
        {
            return await dbContext.HolidayCalendars
                .OrderBy(h => h.HolidayDate)
                .ToListAsync();
        }

        public async Task<HolidayCalendar> AddHolidayAsync(HolidayCalendar holiday)
        {
            await dbContext.HolidayCalendars.AddAsync(holiday);
            await dbContext.SaveChangesAsync();

            return holiday;
        }

        public async Task<HolidayCalendar?> GetHolidayByIdAsync(Guid holidayId)
        {
            return await dbContext.HolidayCalendars
                .FirstOrDefaultAsync(h => h.HolidayId == holidayId);
        }

        public async Task<HolidayCalendar?> DeleteHolidayAsync(Guid holidayId)
        {
            var holiday = await dbContext.HolidayCalendars
                .FirstOrDefaultAsync(h => h.HolidayId == holidayId);

            if (holiday == null)
                return null;

            dbContext.HolidayCalendars.Remove(holiday);
            await dbContext.SaveChangesAsync();

            return holiday;
        }
        public async Task<LeavePolicy?> GetLeavePolicyAsync()
        {
            return await dbContext.LeavePolicies
                .FirstOrDefaultAsync(lp => lp.IsActive);
        }

        public async Task<LeavePolicy> AddLeavePolicyAsync(LeavePolicy leavePolicy)
        {
            await dbContext.LeavePolicies.AddAsync(leavePolicy);
            await dbContext.SaveChangesAsync();

            return leavePolicy;
        }

        public async Task<LeavePolicy?> UpdateLeavePolicyAsync(LeavePolicy leavePolicy)
        {
            dbContext.LeavePolicies.Update(leavePolicy);
            await dbContext.SaveChangesAsync();

            return leavePolicy;
        }
        public async Task<int> GetTotalEmployeesAsync()
        {
            return await dbContext.Users.CountAsync();
        }

        public async Task<int> GetActiveEmployeesAsync()
        {
            return await dbContext.Users.CountAsync(u => u.IsActive);
        }

        public async Task<int> GetInactiveEmployeesAsync()
        {
            return await dbContext.Users.CountAsync(u => !u.IsActive);
        }

        public async Task<int> GetPendingRequestsAsync()
        {
            return await dbContext.LeaveRequests
                .CountAsync(l => l.Status == "Pending");
        }

        public async Task<int> GetApprovedRequestsAsync()
        {
            return await dbContext.LeaveRequests
                .CountAsync(l => l.Status == "Approved");
        }

        public async Task<int> GetRejectedRequestsAsync()
        {
            return await dbContext.LeaveRequests
                .CountAsync(l => l.Status == "Rejected");
        }

        public async Task<int> GetTotalHolidaysAsync()
        {
            return await dbContext.HolidayCalendars.CountAsync();
        }
        public async Task<List<LeaveBalance>> GetAllLeaveBalancesAsync()
        {
            return await dbContext.LeaveBalances.ToListAsync();
        }

        public async Task<User?> GetUserAsync(Guid userId)
        {
            return await dbContext.Users
                .FirstOrDefaultAsync(u => u.UserId == userId);
        }
        public async Task<List<LeaveBalance>> GetAllLeaveBalancesForUnlockAsync()
        {
            return await dbContext.LeaveBalances.ToListAsync();
        }

        public async Task UpdateLeaveBalanceAsync(LeaveBalance leaveBalance)
        {
            dbContext.LeaveBalances.Update(leaveBalance);

            await dbContext.SaveChangesAsync();
        }
        public async Task<List<LeaveRequest>> GetRecentLeaveRequestsAsync()
        {
            return await dbContext.LeaveRequests
                .Include(l => l.User)
                .Include(l => l.LeaveType)
                .OrderByDescending(l => l.StartDate)
                .Take(10)
                .ToListAsync();
        }
    }
}