using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
namespace LeaveManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Employee")]
    public class LeaveController : ControllerBase
    {
        private readonly ILeaveService leaveService;

        public LeaveController(ILeaveService leaveService)
        {
            this.leaveService = leaveService;
        }

        // POST: api/Leave
        [HttpPost]
        public async Task<IActionResult> ApplyLeave(CreateLeaveRequestDto dto)
        {
            var userId = Guid.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var result = await leaveService.ApplyLeaveAsync(dto, userId);

            return CreatedAtAction(nameof(GetMyLeaves), result);
        }

        // GET: api/Leave/My
        [HttpGet("My")]
        public async Task<IActionResult> GetMyLeaves()
        {
            var userId = Guid.Parse(
    User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var result = await leaveService.GetMyLeavesAsync(userId);

            return Ok(result);
        }

        // PUT: api/Leave/{requestId}/Cancel
        [HttpPut("{requestId}/Cancel")]
        public async Task<IActionResult> CancelLeave(Guid requestId)
        {
            var userId = Guid.Parse(
    User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var cancelled = await leaveService.CancelLeaveAsync(requestId, userId);

            if (!cancelled)
            {
                return NotFound("Leave request not found.");
            }

            return Ok("Leave request cancelled successfully.");
        }
    }
}