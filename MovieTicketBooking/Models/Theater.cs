using System.ComponentModel.DataAnnotations;

namespace MovieTicketBooking.Models
{
    public class Theater
    {
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string? Name { get; set; }

        [Required]
        [StringLength(200)]
        public string? Address { get; set; }

        [Required]
        [StringLength(20)]
        public string? Phone { get; set; }

        [Required]
        [Range(50, 500)]
        public int TotalSeats { get; set; }

        public bool IsActive { get; set; } = true;

        public ICollection<ShowTime> ShowTimes { get; set; } = new List<ShowTime>();
    }
}