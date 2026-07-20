
using LeaveManagement.API.Data;
using Microsoft.EntityFrameworkCore;
using LeaveManagement.API.Repositories.Interfaces;
using LeaveManagement.API.Repositories.Implementations;
using LeaveManagement.API.Services.Interfaces;
using LeaveManagement.API.Services.Implementations;
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddControllers();
builder.Services.AddDbContext<ApplicationDbContext>(options =>options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<IUserService, UserService>();

//AddScope is a dependency Injection - When someone asks for an IUserRepository, ASP.NET creates a UserRepository and provides it automatically.
builder.Services.AddScoped<IUserRepository, UserRepository>();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.MapControllers();
app.Run();
