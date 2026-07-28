using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Services;
using LeaveManagement.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace LeaveManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "HR")]
    public class HRController : ControllerBase
    {
        private readonly IHRService hrService;

        public HRController(IHRService hrService)
        {
            this.hrService = hrService;
        }

        [HttpGet("Employees")]
        public async Task<IActionResult> GetAllEmployees()
        {
            var employees = await hrService.GetAllEmployeesAsync();

            return Ok(employees);
        }
        [HttpPost("Employees")]
        public async Task<IActionResult> AddEmployee(AddEmployeeDto dto)
        {
            try
            {
                var employee = await hrService.AddEmployeeAsync(dto);

                return CreatedAtAction(
                    nameof(GetAllEmployees),
                    new { id = employee.UserId },
                    employee);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPut("Employees/{userId:guid}")]
        public async Task<IActionResult> UpdateEmployee(Guid userId, UpdateEmployeeDto dto)
        {
            var updatedEmployee = await hrService.UpdateEmployeeAsync(userId, dto);

            if (updatedEmployee == null)
            {
                return NotFound("Employee not found.");
            }

            return Ok(updatedEmployee);
        }
        [HttpDelete("Employees/{userId:guid}")]
        public async Task<IActionResult> DeleteEmployee(Guid userId)
        {
            var deleted = await hrService.DeleteEmployeeAsync(userId);

            if (!deleted)
            {
                return NotFound("Employee not found.");
            }

            return Ok("Employee deactivated successfully.");
        }
        [HttpGet("Holidays")]
        public async Task<IActionResult> GetAllHolidays()
        {
            var holidays = await hrService.GetAllHolidaysAsync();
            return Ok(holidays);
        }
        [HttpPost("Holidays")]
        public async Task<IActionResult> AddHoliday(AddHolidayDto dto)
        {
            var holiday = await hrService.AddHolidayAsync(dto);

            return CreatedAtAction(
                nameof(GetAllHolidays),
                new { holidayId = holiday.HolidayId },
                holiday);
        }
        [HttpDelete("Holidays/{holidayId:guid}")]
        public async Task<IActionResult> DeleteHoliday(Guid holidayId)
        {
            var deleted = await hrService.DeleteHolidayAsync(holidayId);

            if (!deleted)
            {
                return NotFound("Holiday not found.");
            }

            return Ok("Holiday deleted successfully.");
        }
        [HttpGet("LeavePolicy")]
        public async Task<IActionResult> GetLeavePolicy()
        {
            var policy = await hrService.GetLeavePolicyAsync();

            if (policy == null)
            {
                return NotFound("Leave policy not found.");
            }

            return Ok(policy);
        }
        [HttpPut("LeavePolicy")]
        public async Task<IActionResult> UpdateLeavePolicy(UpdateLeavePolicyDto dto)
        {
            var policy = await hrService.UpdateLeavePolicyAsync(dto);

            return Ok(policy);
        }
        [HttpGet("Reports")]
        public async Task<IActionResult> GetReports()
        {
            var report = await hrService.GetReportAsync();

            return Ok(report);
        }
        [HttpGet("LeaveBalances")]
        public async Task<IActionResult> GetAllLeaveBalances()
        {
            var balances = await hrService.GetAllLeaveBalancesAsync();

            return Ok(balances);
        }
        [HttpPost("UnlockQuarter/{quarter}")]
        public async Task<IActionResult> UnlockQuarter(int quarter)
        {
            if (quarter < 1 || quarter > 4)
            {
                return BadRequest("Quarter must be between 1 and 4.");
            }

            await hrService.UnlockQuarterAsync(quarter);

            return Ok($"Quarter {quarter} unlocked successfully.");
        }
        [HttpGet("RecentLeaves")]
        public async Task<IActionResult> GetRecentLeaves()
        {
            var recentLeaves = await hrService.GetRecentLeaveRequestsAsync();

            return Ok(recentLeaves);
        }
    }
}