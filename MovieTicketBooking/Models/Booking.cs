using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MovieTicketBooking.Models
{
    public class Booking
    {
        public int Id { get; set; }

        [Required]
        public int ShowTimeId { get; set; }
        public ShowTime? ShowTime { get; set; }

        [Required]
        [StringLength(100)]
        public string? CustomerName { get; set; }

        [Required]
        [EmailAddress]
        [StringLength(150)]
        public string? CustomerEmail { get; set; }

        [Required]
        [StringLength(15)]
        public string? CustomerPhone { get; set; }

        [Required]
        [Range(1, 10)]
        public int NumberOfSeats { get; set; }

        [Required]
        [Column(TypeName = "decimal(10,2)")]
        public decimal TotalAmount { get; set; }

        [Required]
        public DateTime BookingDate { get; set; } = DateTime.Now;

        [Required]
        [StringLength(20)]
        public string? BookingReference { get; set; }

        [StringLength(50)]
        public string Status { get; set; } = "Confirmed";
    }
}