using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace VladovClothingStore.Migrations
{
    public partial class ProductDetails : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "StockBySizeJson", table: "Clothes", type: "TEXT",
                nullable: false, defaultValue: "{}");
            migrationBuilder.AddColumn<string>(
                name: "ImageUrlsJson", table: "Clothes", type: "TEXT",
                nullable: false, defaultValue: "[]");

            // Example quantities for the initial collection. Replace with actual stock before selling.
            migrationBuilder.Sql("""
                UPDATE Clothes SET StockBySizeJson = '{"S":5,"M":8,"L":6,"XL":3}'
                WHERE IsActive = 1 AND Name IN (
                    'Nike Air Jordan Hoodie', 'Nike Swoosh Hoodie', 'Nike Air Hoodie',
                    'Hugo Hoodie', 'TNF Nuptse Jacket', 'Nike Jacket'
                );
                UPDATE Clothes SET ImageUrlsJson = '["/images/product-air-view-2.jpg","/images/product-air-view-3.jpg","/images/product-air-view-4.jpg"]' WHERE IsActive = 1 AND Name = 'Nike Air Hoodie';
                UPDATE Clothes SET ImageUrlsJson = '["/images/product-swoosh-view-2.jpg","/images/product-swoosh-view-3.jpg","/images/product-swoosh-view-4.jpg"]' WHERE IsActive = 1 AND Name = 'Nike Swoosh Hoodie';
                UPDATE Clothes SET ImageUrlsJson = '["/images/product-jacket-view-2.jpg","/images/product-jacket-view-3.jpg","/images/product-jacket-view-4.jpg"]' WHERE IsActive = 1 AND Name = 'Nike Jacket';
                """);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(name: "StockBySizeJson", table: "Clothes");
            migrationBuilder.DropColumn(name: "ImageUrlsJson", table: "Clothes");
        }
    }
}
