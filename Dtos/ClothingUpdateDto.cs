using System.Collections.Generic;

namespace VladovClothingStore.Dtos
{
    public class ClothingUpdateDto
    {
        public string Name { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public int CategoryId { get; set; }
        public string ImageUrl { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string? Brand { get; set; }
        public List<string>? Sizes { get; set; }
        public decimal? OriginalPrice { get; set; }
        public Dictionary<string, int>? StockBySize { get; set; }
        public List<string>? ImageUrls { get; set; }
    }
}
