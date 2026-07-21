using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;

namespace LeaveManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    //[Authorize]
    public class UsersController : ControllerBase
    {
        private readonly IUserService userService;
        //userService is a depency injected. uses Dependency Injection. ASP.NET Core automatically provides the UserService implementation because you registered it in Program.cs.
        public UsersController(IUserService userService)
        {
            this.userService = userService;
        }

        // GET: api/users
        [Authorize(Roles = "HR,Manager")]
        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await userService.GetAllUsersAsync();

            return Ok(users);
        }
        // GET: api/users/{id}
        [Authorize(Roles = "HR,Manager,Employee")]
        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetUserById(Guid id)
        {
            var user = await userService.GetUserByIdAsync(id);

            if (user == null)
            {
                return NotFound();
            }

            return Ok(user);
        }
        // POST: api/users
        [Authorize(Roles = "HR")]
        [HttpPost]
        public async Task<IActionResult> CreateUser(CreateUserRequestDto request)
        {
            var user = await userService.CreateUserAsync(request);

            return CreatedAtAction(
                nameof(GetUserById),
                new { id = user.UserId },
                user);
        }
        // PUT: api/users/{id}
        [Authorize(Roles = "HR")]
        [HttpPut("{id:guid}")]
        public async Task<IActionResult> UpdateUser(Guid id, UpdateUserRequestDto request)
        {
            var user = await userService.UpdateUserAsync(id, request);

            if (user == null)
            {
                return NotFound();
            }

            return Ok(user);
        }
        [Authorize(Roles = "HR")]
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> DeleteUser(Guid id)
        {
            var deleted = await userService.DeleteUserAsync(id);

            if (!deleted)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}