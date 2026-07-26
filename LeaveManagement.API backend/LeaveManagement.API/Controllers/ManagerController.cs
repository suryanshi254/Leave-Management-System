using System.Security.Claims;
using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LeaveManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Manager")]
    public class ManagerController : ControllerBase
    {
        private readonly IManagerService managerService;

        public ManagerController(IManagerService managerService)
        {
            this.managerService = managerService;
        }

        [HttpGet("PendingLeaves")]
        public async Task<IActionResult> GetPendingLeaves()
        {
            var pendingLeaves = await managerService.GetPendingLeavesAsync();
            return Ok(pendingLeaves);
        }

        [HttpPut("{requestId:guid}/Approve")]
        public async Task<IActionResult> ApproveLeave(
            Guid requestId,
            ApproveLeaveDto dto)
        {
            var managerId = Guid.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var result = await managerService.ApproveLeaveAsync(
                requestId,
                managerId,
                dto);

            if (!result)
            {
                return BadRequest("Unable to approve leave request.");
            }

            return Ok("Leave approved successfully.");
        }

        [HttpPut("{requestId:guid}/Reject")]
        public async Task<IActionResult> RejectLeave(Guid requestId, ApproveLeaveDto dto)
        {
            var managerId = Guid.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var result = await managerService.RejectLeaveAsync(
                requestId,
                managerId,
                dto);

            if (!result)
            {
                return BadRequest("Unable to reject leave request.");
            }

            return Ok("Leave rejected successfully.");
        }
        [HttpGet("TeamCalendar")]
        public async Task<IActionResult> GetTeamCalendar()
        {
            var calendar = await managerService.GetTeamCalendarAsync();

            return Ok(calendar);

        }
    }
}