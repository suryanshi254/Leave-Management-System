using LeaveManagement.API.Models.Domain;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace LeaveManagement.API.Repositories.Interfaces
{
    public interface IUserRepository
    {
        Task<List<User>> GetAllAsync();

        Task<User?> GetByIdAsync(Guid id);

        Task<User> CreateAsync(User user);

        Task<User?> UpdateAsync(Guid id, User user);

        Task<User?> DeleteAsync(Guid id);
        Task<User?> GetByEmailAsync(string email);
        
    }
}