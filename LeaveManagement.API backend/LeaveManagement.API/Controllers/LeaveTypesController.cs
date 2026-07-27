using LeaveManagement.API.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LeaveManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class LeaveTypesController : ControllerBase
    {
        private readonly ApplicationDbContext dbContext;

        public LeaveTypesController(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        // GET: api/LeaveTypes
        [HttpGet]
        public async Task<IActionResult> GetLeaveTypes()
        {
            var leaveTypes = await dbContext.LeaveTypes
                .OrderBy(x => x.Name)
                .Select(x => new
                {
                    leaveTypeId = x.LeaveTypeId,
                    name = x.Name
                })
                .ToListAsync();

            return Ok(leaveTypes);
        }
    }
}