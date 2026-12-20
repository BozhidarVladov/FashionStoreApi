using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace VladovClothingStore.Dtos
{
    public class OrderCreateDto
    {
        [Required, EmailAddress]
        public string UserEmail { get; set; } = string.Empty;
        [Required]
        public string FullName { get; set; } = string.Empty;
        [Required]
        public string PhoneNumber { get; set; } = string.Empty;
        [Required]
        public string City { get; set; } = string.Empty; 
        [Required]
        public string DeliveryAddress { get; set; } = string.Empty;
        public string PaymentMethod { get; set; } = "Наложен платеж";

        public List<OrderItemCreateDto> Items { get; set; } = new();
    }
}
