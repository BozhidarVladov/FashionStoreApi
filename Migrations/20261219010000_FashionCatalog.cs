using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace VladovClothingStore.Migrations
{
    public partial class FashionCatalog : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "AvailableSizes", table: "Clothes", type: "TEXT",
                nullable: false, defaultValue: "S,M,L,XL");
            migrationBuilder.AddColumn<string>(
                name: "Brand", table: "Clothes", type: "TEXT",
                nullable: false, defaultValue: "");
            migrationBuilder.AddColumn<bool>(
                name: "IsActive", table: "Clothes", type: "INTEGER",
                nullable: false, defaultValue: true);
            migrationBuilder.AddColumn<decimal>(
                name: "OriginalPrice", table: "Clothes", type: "TEXT", nullable: true);

            // Keep previous products for existing orders and hide them from the catalog.
            migrationBuilder.Sql("""
                UPDATE Clothes SET IsActive = 0;
                INSERT INTO Categories (Name)
                    SELECT 'Суитшърти' WHERE NOT EXISTS (SELECT 1 FROM Categories WHERE Name = 'Суитшърти');
                INSERT INTO Categories (Name)
                    SELECT 'Якета' WHERE NOT EXISTS (SELECT 1 FROM Categories WHERE Name = 'Якета');

                INSERT INTO Clothes (Name, Price, ImageUrl, Description, CategoryId, Brand, AvailableSizes, OriginalPrice, IsActive)
                SELECT 'Nike Air Jordan Hoodie', '89.90', '/images/product-jordan.jpg',
                    'Суитшърт с качулка от колекцията Jordan.', Id, 'Nike', 'S,M,L,XL', '119.90', 1
                    FROM Categories WHERE Name = 'Суитшърти' LIMIT 1;
                INSERT INTO Clothes (Name, Price, ImageUrl, Description, CategoryId, Brand, AvailableSizes, OriginalPrice, IsActive)
                SELECT 'Nike Swoosh Hoodie', '69.90', '/images/product-swoosh.png',
                    'Суитшърт с качулка и акцент Swoosh.', Id, 'Nike', 'S,M,L,XL', '89.90', 1
                    FROM Categories WHERE Name = 'Суитшърти' LIMIT 1;
                INSERT INTO Clothes (Name, Price, ImageUrl, Description, CategoryId, Brand, AvailableSizes, OriginalPrice, IsActive)
                SELECT 'Nike Air Hoodie', '74.90', '/images/product-air.png',
                    'Суитшърт с качулка от серията Nike Air.', Id, 'Nike', 'S,M,L,XL', '99.90', 1
                    FROM Categories WHERE Name = 'Суитшърти' LIMIT 1;
                INSERT INTO Clothes (Name, Price, ImageUrl, Description, CategoryId, Brand, AvailableSizes, OriginalPrice, IsActive)
                SELECT 'Hugo Hoodie', '89.90', '/images/product-hugo.jpg',
                    'Суитшърт с качулка от HUGO.', Id, 'HUGO', 'S,M,L,XL', '129.90', 1
                    FROM Categories WHERE Name = 'Суитшърти' LIMIT 1;
                INSERT INTO Clothes (Name, Price, ImageUrl, Description, CategoryId, Brand, AvailableSizes, OriginalPrice, IsActive)
                SELECT 'TNF Nuptse Jacket', '189.90', '/images/product-nuptse.jpg',
                    'Пухено яке от серията Nuptse на The North Face.', Id, 'The North Face', 'S,M,L,XL', '249.90', 1
                    FROM Categories WHERE Name = 'Якета' LIMIT 1;
                INSERT INTO Clothes (Name, Price, ImageUrl, Description, CategoryId, Brand, AvailableSizes, OriginalPrice, IsActive)
                SELECT 'Nike Jacket', '99.90', '/images/product-jacket.png',
                    'Спортно яке от Nike.', Id, 'Nike', 'S,M,L,XL', '129.90', 1
                    FROM Categories WHERE Name = 'Якета' LIMIT 1;
                """);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            throw new NotSupportedException("Каталогът може да съдържа поръчки. Възстановете архив на базата за връщане на тази миграция.");
        }
    }
}
