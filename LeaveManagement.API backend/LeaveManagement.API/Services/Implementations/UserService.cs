using LeaveManagement.API.Models.Domain;
using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Repositories.Interfaces;
using LeaveManagement.API.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace LeaveManagement.API.Services.Implementations
{
    public class UserService : IUserService
    {
        private readonly IUserRepository userRepository;

        public UserService(IUserRepository userRepository)
        {
            this.userRepository = userRepository;
        }

        public async Task<List<UserDto>> GetAllUsersAsync()
        {
            //this is called repository and it retures db entities
            var users = await userRepository.GetAllAsync();


            var userDtos = users.Select(user => new UserDto
            {
                UserId = user.UserId,
                Name = user.Name,
                Email = user.Email,
                RoleName = user.Role.RoleName,
                IsActive = user.IsActive
            }).ToList();

            return userDtos;
        }

        public async Task<UserDto?> GetUserByIdAsync(Guid id)
        {
            var user = await userRepository.GetByIdAsync(id);

            if (user == null)
            {
                return null;
            }

            return new UserDto
            {
                UserId = user.UserId,
                Name = user.Name,
                Email = user.Email,
                RoleName = user.Role.RoleName,
                IsActive = user.IsActive
            };
        }

        public async Task<UserDto> CreateUserAsync(CreateUserRequestDto request)
        {
            var user = new User
            {
                UserId = Guid.NewGuid(),
                Name = request.Name,
                Email = request.Email,
                PasswordHash = request.Password, // We'll hash this later
                RoleId = request.RoleId,
                IsActive = true
            };

            user = await userRepository.CreateAsync(user);

            return new UserDto
            {
                UserId = user.UserId,
                Name = user.Name,
                Email = user.Email,
                RoleName = user.Role?.RoleName ?? "",
                IsActive = user.IsActive
            };
        }

        public async Task<UserDto?> UpdateUserAsync(Guid id, UpdateUserRequestDto request)
        {
            var updatedUser = new User
            {
                Name = request.Name,
                Email = request.Email,
                RoleId = request.RoleId,
                IsActive = request.IsActive
            };

            var user = await userRepository.UpdateAsync(id, updatedUser);

            if (user == null)
            {
                return null;
            }

            return new UserDto
            {
                UserId = user.UserId,
                Name = user.Name,
                Email = user.Email,
                RoleName = user.Role?.RoleName ?? "",
                IsActive = user.IsActive
            };
        }

        public async Task<bool> DeleteUserAsync(Guid id)
        {
            var user = await userRepository.DeleteAsync(id);

            return user != null;
        }
    }
}