using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Moq;
using VladovClothingStore;
using VladovClothingStore.Dtos;
using VladovClothingStore.Models;
using VladovClothingStore.Services;
using Xunit;

namespace VladovClothingStore.Tests
{
    public class StoreServiceTests
    {
        private readonly Mock<IEmailService> _mockEmailService;

        public StoreServiceTests()
        {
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
        public async Task GetAllClothesAsync_ReturnsAllItemsFromDatabase()
        {
            using var context = GetInMemoryDbContext();
            
            var testCategory = new Category { Id = 1, Name = "Облекло" };
            context.Categories.Add(testCategory);

            context.Clothes.Add(new ClothingItem { Id = 1, Name = "Зимно яке", Price = 150.00m, CategoryId = 1, Category = testCategory });
            context.Clothes.Add(new ClothingItem { Id = 2, Name = "Шапка", Price = 15.00m, CategoryId = 1, Category = testCategory });
            await context.SaveChangesAsync();

            var service = new StoreService(context, _mockEmailService.Object);

            var result = await service.GetAllClothesAsync();

            Assert.NotNull(result);
            Assert.Equal(2, result.Count());
        }

        [Fact]
        public async Task GetClothingByIdAsync_ReturnsCorrectItem_WhenItemExists()
        {
            using var context = GetInMemoryDbContext();

            var testCategory = new Category { Id = 1, Name = "Облекло" };
            context.Categories.Add(testCategory);

            context.Clothes.Add(new ClothingItem { Id = 10, Name = "Суитшърт", Price = 59.99m, CategoryId = 1, Category = testCategory });
            await context.SaveChangesAsync();

            var service = new StoreService(context, _mockEmailService.Object);

            var result = await service.GetClothingByIdAsync(10);

            Assert.NotNull(result);
            Assert.Equal("Суитшърт", result.Name);
        }

        [Fact]
        public async Task CreateOrderAsync_ValidOrder_SavesOrderToDatabaseAndSendsEmail()
        {
            using var context = GetInMemoryDbContext();
            var item = new ClothingItem { Id = 5, Name = "Маркова тениска", Price = 45.00m };
            context.Clothes.Add(item);
            await context.SaveChangesAsync();

            var service = new StoreService(context, _mockEmailService.Object);

            var orderDto = new OrderCreateDto
            {
                UserEmail = "customer@example.com",
                FullName = "Георги Георгиев",
                PhoneNumber = "0878123456",
                City = "Варна",
                DeliveryAddress = "ул. Морска 12",
                PaymentMethod = "Наложен платеж",
                Items = new List<OrderItemCreateDto>
                {
                    new OrderItemCreateDto { ClothingItemId = 5, Quantity = 2, Size = "L" }
                }
            };

            var result = await service.CreateOrderAsync(orderDto);

            Assert.True(result);
            Assert.Single(context.Orders);
            _mockEmailService.Verify(e => e.SendEmailAsync("customer@example.com", It.IsAny<string>(), It.IsAny<string>()), Times.Once);
        }
    }
}