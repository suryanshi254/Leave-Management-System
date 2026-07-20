using LeaveManagement.API.Models.DTO;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace LeaveManagement.API.Services.Interfaces
{
    public interface IUserService
    {
        Task<List<UserDto>> GetAllUsersAsync();

        Task<UserDto?> GetUserByIdAsync(Guid id);

        Task<UserDto> CreateUserAsync(CreateUserRequestDto request);

        Task<UserDto?> UpdateUserAsync(Guid id, UpdateUserRequestDto request);

        Task<bool> DeleteUserAsync(Guid id);
    }
}