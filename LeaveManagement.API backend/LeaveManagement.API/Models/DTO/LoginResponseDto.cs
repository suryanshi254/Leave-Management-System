namespace LeaveManagement.API.Models.DTO
{
    public class LoginResponseDto
    {
        public string JwtToken { get; set; } = string.Empty;

        public string Role { get; set; } = string.Empty;

        public string Name { get; set; } = string.Empty;
    }
}
