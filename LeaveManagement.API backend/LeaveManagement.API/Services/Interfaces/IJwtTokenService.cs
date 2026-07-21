using LeaveManagement.API.Models.Domain;

namespace LeaveManagement.API.Services.Interfaces
{
    public interface IJwtTokenService
    {
        //We pass the logged-in User object, and the service returns a JWT token as a string.
        string CreateJwtToken(User user);
    }
}