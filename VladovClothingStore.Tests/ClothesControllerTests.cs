using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Moq;
using VladovClothingStore.Controllers;
using VladovClothingStore.Dtos;
using VladovClothingStore.Models;
using VladovClothingStore.Services;
using Xunit;

namespace VladovClothingStore.Tests
{
    public class ClothesControllerTests
    {
        private readonly Mock<IStoreService> _mockStoreService;
        private readonly Mock<IEmailService> _mockEmailService;
        private readonly ClothesController _controller;

        public ClothesControllerTests()
        {
            _mockStoreService = new Mock<IStoreService>();
            _mockEmailService = new Mock<IEmailService>();

            _controller = new ClothesController(_mockStoreService.Object, _mockEmailService.Object);
        }

        [Fact]
        public async Task GetAll_ReturnsOkResult_WithListOfItems()
        {
            var fakeClothes = new List<ClothingReadDto>
            {
                new ClothingReadDto { Id = 1, Name = "Черна тениска", Price = 29.99m },
                new ClothingReadDto { Id = 2, Name = "Сини дънки", Price = 79.99m }
            };

            _mockStoreService
                .Setup(service => service.GetAllClothesAsync())
                .ReturnsAsync(fakeClothes);

            var result = await _controller.GetAll();

            var okResult = Assert.IsType<OkObjectResult>(result.Result);
            var items = Assert.IsAssignableFrom<IEnumerable<ClothingReadDto>>(okResult.Value);
            Assert.Equal(2, items.Count());
        }

        [Fact]
        public async Task BuyClothing_WhenItemNotFound_ReturnsNotFound()
        {
            _mockStoreService
                .Setup(service => service.GetAllClothesAsync())
                .ReturnsAsync(new List<ClothingReadDto>());

            var result = await _controller.BuyClothing(999);

            Assert.IsType<NotFoundObjectResult>(result);
        }

        [Fact]
        public async Task Create_ValidDto_ReturnsOkAndInvokesAddClothingAsync()
        {
            var createDto = new ClothingCreateDto
            {
                Name = "Нов суитшърт",
                Price = 89.99m,
                CategoryId = 1,
                Description = "Лимитирана серия",
                ImageUrl = "https://example.com/image.jpg"
            };

            var result = await _controller.Create(createDto);

            Assert.IsType<OkObjectResult>(result);
            _mockStoreService.Verify(s => s.AddClothingAsync(It.Is<ClothingItem>(c => c.Name == createDto.Name)), Times.Once);
        }
    }
}