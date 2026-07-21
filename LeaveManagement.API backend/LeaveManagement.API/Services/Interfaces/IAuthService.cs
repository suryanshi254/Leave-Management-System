using LeaveManagement.API.Models.DTO;

namespace LeaveManagement.API.Services.Interfaces
{
    public interface IAuthService
    {
        Task<LoginResponseDto?> LoginAsync(LoginRequestDto request);
    }
}