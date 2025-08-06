using System.ComponentModel.DataAnnotations;

namespace MovieTicketBooking.Models
{
    public class Movie
    {
        public int Id { get; set; }

        [Required]
        [StringLength(200)]
        public string? Title { get; set; }

        [StringLength(1000)]
        public string? Description { get; set; }

        [Required]
        [StringLength(50)]
        public string? Genre { get; set; }

        [Range(60, 300)]
        public int Duration { get; set; } // in minutes

        [Required]
        public DateTime ReleaseDate { get; set; }

        [StringLength(500)]
        public string? ImageUrl { get; set; }

        [Required]
        [Range(0, 5)]
        public decimal Rating { get; set; }

        public bool IsActive { get; set; } = true;

        public ICollection<ShowTime> ShowTimes { get; set; } = new List<ShowTime>();
    }
}