using LeaveManagement.API.Models.DTO;
using LeaveManagement.API.Repositories.Interfaces;
using LeaveManagement.API.Services.Interfaces;

namespace LeaveManagement.API.Services.Implementations
{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository userRepository;
        private readonly IJwtTokenService jwtTokenService;

        public AuthService(
            IUserRepository userRepository,
            IJwtTokenService jwtTokenService)
        {
            this.userRepository = userRepository;
            this.jwtTokenService = jwtTokenService;
        }

        public async Task<LoginResponseDto?> LoginAsync(LoginRequestDto request)
        {
            // Find user by email
            var user = await userRepository.GetByEmailAsync(request.Email);

            // User not found
            if (user == null)
            {
                return null;
            }

            // Validate password
            // NOTE: Plain text comparison for now.
            // We'll replace this with password hashing later.
            if (user.PasswordHash != request.Password)
            {
                return null;
            }

            // Generate JWT Token
            var token = jwtTokenService.CreateJwtToken(user);

            // Return response
            return new LoginResponseDto
            {
                JwtToken = token,
                Role = user.Role.RoleName,
                Name = user.Name
            };
        }
    }
}