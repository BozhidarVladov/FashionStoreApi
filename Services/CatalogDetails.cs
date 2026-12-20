using System.Collections.Generic;
using System.Linq;
using System.Text.Json;
using VladovClothingStore.Models;

namespace VladovClothingStore.Services;

public static class CatalogDetails
{
    public static Dictionary<string, int> ReadStock(ClothingItem item) =>
        JsonSerializer.Deserialize<Dictionary<string, int>>(item.StockBySizeJson) ?? new();

    public static List<string> ReadImages(ClothingItem item) =>
        JsonSerializer.Deserialize<List<string>>(item.ImageUrlsJson) ?? new();

    public static string WriteStock(Dictionary<string, int> stock) => JsonSerializer.Serialize(stock);
    public static string WriteImages(List<string> images) => JsonSerializer.Serialize(images.Distinct().ToList());

    public static bool IsValidStock(Dictionary<string, int>? stock, List<string>? sizes) =>
        stock == null || stock.All(pair =>
            !string.IsNullOrWhiteSpace(pair.Key) && pair.Value >= 0 &&
            (sizes == null || sizes.Contains(pair.Key)));
}
