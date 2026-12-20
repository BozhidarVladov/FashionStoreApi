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

        private ApplicationDbContext GetSqliteDbContext()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseSqlite("Data Source=:memory:")
                .Options;

            var context = new ApplicationDbContext(options);
            context.Database.OpenConnection();
            context.Database.EnsureCreated();
            return context;
        }

        [Fact]
        public async Task GetAllClothesAsync_ReturnsAllItemsFromDatabase()
        {
            using var context = GetSqliteDbContext();
            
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
            using var context = GetSqliteDbContext();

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
            using var context = GetSqliteDbContext();
            context.Categories.Add(new Category { Id = 1, Name = "Облекло" });
            var item = new ClothingItem { CategoryId = 1, Id = 5, Name = "Маркова тениска", Price = 45.00m, StockBySizeJson = """{"L":3}""" };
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
            Assert.Equal(1, CatalogDetails.ReadStock(item)["L"]);
            _mockEmailService.Verify(e => e.SendEmailAsync("customer@example.com", It.IsAny<string>(), It.IsAny<string>()), Times.Once);
        }

        [Fact]
        public async Task CreateOrderAsync_InsufficientStock_DoesNotSaveOrder()
        {
            using var context = GetSqliteDbContext();
            context.Categories.Add(new Category { Id = 1, Name = "Облекло" });
            context.Clothes.Add(new ClothingItem
            {
                CategoryId = 1, Id = 5, Name = "Суитшърт", Price = 45m, StockBySizeJson = """{"L":1}"""
            });
            await context.SaveChangesAsync();
            var service = new StoreService(context, _mockEmailService.Object);
            var order = new OrderCreateDto
            {
                UserEmail = "customer@example.com", FullName = "Тест",
                PhoneNumber = "123456", City = "София", DeliveryAddress = "Тест",
                Items = new() { new OrderItemCreateDto { ClothingItemId = 5, Size = "L", Quantity = 2 } }
            };

            Assert.False(await service.CreateOrderAsync(order));
            Assert.Empty(context.Orders);
            var product = await context.Clothes.FindAsync(5);
            Assert.NotNull(product);
            Assert.Equal(1, CatalogDetails.ReadStock(product)["L"]);
        }
    }
}