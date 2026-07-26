namespace LeaveManagement.API.Models.Domain
{
    public class User
    {
        public Guid UserId { get; set;  }
        public string Name { get; set; }=string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PasswordHash { get; set; }= string.Empty;
        public Guid RoleId {  get; set; }
        public Role Role { get; set; } = null!;
        public bool IsActive { get; set; } = true;
        //one to many requests
        public ICollection<LeaveRequest> LeaveRequests { get; set; } = new List<LeaveRequest>();
        
    }
}
