using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Moq;
using VladovClothingStore;
using VladovClothingStore.Controllers;
using VladovClothingStore.Models;
using VladovClothingStore.Services;
using Xunit;

namespace VladovClothingStore.Tests
{
    public class AuthControllerTests
    {
        private readonly Mock<IConfiguration> _mockConfiguration;
        private readonly Mock<IEmailService> _mockEmailService;

        public AuthControllerTests()
        {
            _mockConfiguration = new Mock<IConfiguration>();
            _mockEmailService = new Mock<IEmailService>();
        }

        private ApplicationDbContext GetInMemoryDbContext()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;

            return new ApplicationDbContext(options);
        }

        [Fact]
        public async Task Register_NewUser_ReturnsOkAndSendsWelcomeEmail()
        {
            using var context = GetInMemoryDbContext();
            var controller = new AuthController(_mockConfiguration.Object, context, _mockEmailService.Object);
            var userDto = new UserDto { Email = "newuser@example.com", Password = "Password123!" };

            var result = await controller.Register(userDto);

            var okResult = Assert.IsType<OkObjectResult>(result);
            Assert.Single(context.Users);

            _mockEmailService.Verify(e => e.SendEmailAsync("newuser@example.com", It.IsAny<string>(), It.IsAny<string>()), Times.Once);
        }

        [Fact]
        public async Task Register_ExistingUser_ReturnsBadRequest()
        {
            using var context = GetInMemoryDbContext();
            context.Users.Add(new User { Email = "existing@example.com", PasswordHash = "hashed_pw", Role = "Admin" });
            await context.SaveChangesAsync();

            var controller = new AuthController(_mockConfiguration.Object, context, _mockEmailService.Object);
            var userDto = new UserDto { Email = "existing@example.com", Password = "Password123!" };

            var result = await controller.Register(userDto);

            var badRequestResult = Assert.IsType<BadRequestObjectResult>(result);
            Assert.Equal("Потребител с този имейл вече съществува.", badRequestResult.Value);
        }

        [Fact]
        public async Task Login_ValidCredentials_ReturnsOkWithJwtToken()
        {
            using var context = GetInMemoryDbContext();
            var rawPassword = "Password123!";
            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(rawPassword);

            context.Users.Add(new User { Email = "login@example.com", PasswordHash = hashedPassword, Role = "Admin" });
            await context.SaveChangesAsync();

            var controller = new AuthController(_mockConfiguration.Object, context, _mockEmailService.Object);
            var loginDto = new UserDto { Email = "login@example.com", Password = rawPassword };

            var result = await controller.Login(loginDto);

            var okResult = Assert.IsType<OkObjectResult>(result);
            Assert.NotNull(okResult.Value);
        }

        [Fact]
        public async Task Login_InvalidPassword_ReturnsBadRequest()
        {
            using var context = GetInMemoryDbContext();
            var hashedPassword = BCrypt.Net.BCrypt.HashPassword("Password123!");

            context.Users.Add(new User { Email = "login@example.com", PasswordHash = hashedPassword, Role = "Admin" });
            await context.SaveChangesAsync();

            var controller = new AuthController(_mockConfiguration.Object, context, _mockEmailService.Object);
            var loginDto = new UserDto { Email = "login@example.com", Password = "WrongPassword123!" };

            var result = await controller.Login(loginDto);

            var badRequestResult = Assert.IsType<BadRequestObjectResult>(result);
            Assert.Equal("Грешен имейл или парола.", badRequestResult.Value);
        }
    }
}