using System.Collections.Generic;

namespace VladovClothingStore.Dtos
{
    public class ClothingReadDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public int CategoryId { get; set; }
        public string CategoryName { get; set; } = string.Empty;
        public string ImageUrl {get; set;} = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Brand { get; set; } = string.Empty;
        public List<string> Sizes { get; set; } = new();
        public decimal? OriginalPrice { get; set; }
        public Dictionary<string, int> StockBySize { get; set; } = new();
        public List<string> ImageUrls { get; set; } = new();
    }
}
