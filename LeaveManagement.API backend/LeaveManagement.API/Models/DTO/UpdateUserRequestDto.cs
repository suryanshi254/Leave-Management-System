namespace LeaveManagement.API.Models.DTO
{
    public class UpdateUserRequestDto
    {
        public string Name { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public Guid RoleId { get; set; }

        public bool IsActive { get; set; }
    }
}