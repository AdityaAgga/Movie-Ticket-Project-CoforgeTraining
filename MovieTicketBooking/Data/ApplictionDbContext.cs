using Microsoft.EntityFrameworkCore;
using MovieTicketBooking.Models;

namespace MovieTicketBooking.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        public DbSet<Movie> Movies { get; set; }
        public DbSet<Theater> Theaters { get; set; }
        public DbSet<ShowTime> ShowTimes { get; set; }
        public DbSet<Booking> Bookings { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure relationships
            modelBuilder.Entity<ShowTime>()
                .HasOne(s => s.Movie)
                .WithMany(m => m.ShowTimes)
                .HasForeignKey(s => s.MovieId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<ShowTime>()
                .HasOne(s => s.Theater)
                .WithMany(t => t.ShowTimes)
                .HasForeignKey(s => s.TheaterId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Booking>()
                .HasOne(b => b.ShowTime)
                .WithMany(s => s.Bookings)
                .HasForeignKey(b => b.ShowTimeId)
                .OnDelete(DeleteBehavior.Cascade);

            // Seed data
            SeedData(modelBuilder);
        }

        private void SeedData(ModelBuilder modelBuilder)
        {
            // Seed Movies
            modelBuilder.Entity<Movie>().HasData(
                new Movie
                {
                    Id = 1,
                    Title = "Avatar: The Way of Water",
                    Description = "Jake Sully and Neytiri have formed a family and are doing everything to stay together.",
                    Genre = "Sci-Fi",
                    Duration = 192,
                    ReleaseDate = new DateTime(2022, 12, 16),
                    ImageUrl = "image/avatar.jpg",
                    Rating = 4.5m
                },
                new Movie
                {
                    Id = 2,
                    Title = "Top Gun: Maverick",
                    Description = "After thirty years, Maverick is still pushing the envelope as a top naval aviator.",
                    Genre = "Action",
                    Duration = 131,
                    ReleaseDate = new DateTime(2022, 5, 27),
                    ImageUrl = "https://via.placeholder.com/300x450/ff6600/ffffff?text=Top+Gun",
                    Rating = 4.8m
                },
                new Movie
                {
                    Id = 3,
                    Title = "Black Panther: Wakanda Forever",
                    Description = "The people of Wakanda fight to protect their home from intervening world powers.",
                    Genre = "Action",
                    Duration = 161,
                    ReleaseDate = new DateTime(2022, 11, 11),
                    ImageUrl = "https://via.placeholder.com/300x450/663399/ffffff?text=Black+Panther",
                    Rating = 4.2m
                }
            );

            // Seed Theaters
            modelBuilder.Entity<Theater>().HasData(
                new Theater { Id = 1, Name = "CineMax Downtown", Address = "123 Main Street, City Center", Phone = "+1-555-0101", TotalSeats = 200 },
                new Theater { Id = 2, Name = "Multiplex Mall", Address = "456 Shopping Mall, North District", Phone = "+1-555-0102", TotalSeats = 150 },
                new Theater { Id = 3, Name = "Grand Cinema", Address = "789 Entertainment Ave, South Side", Phone = "+1-555-0103", TotalSeats = 300 }
            );

            // Seed ShowTimes
            var today = DateTime.Today;
            modelBuilder.Entity<ShowTime>().HasData(
                // Avatar showtimes
                new ShowTime { Id = 1, MovieId = 1, TheaterId = 1, StartTime = today.AddDays(1).AddHours(14), Price = 12.50m, AvailableSeats = 200 },
                new ShowTime { Id = 2, MovieId = 1, TheaterId = 1, StartTime = today.AddDays(1).AddHours(18), Price = 15.00m, AvailableSeats = 200 },
                new ShowTime { Id = 3, MovieId = 1, TheaterId = 2, StartTime = today.AddDays(1).AddHours(16), Price = 11.00m, AvailableSeats = 150 },

                // Top Gun showtimes
                new ShowTime { Id = 4, MovieId = 2, TheaterId = 2, StartTime = today.AddDays(1).AddHours(15), Price = 13.50m, AvailableSeats = 150 },
                new ShowTime { Id = 5, MovieId = 2, TheaterId = 3, StartTime = today.AddDays(1).AddHours(19), Price = 16.00m, AvailableSeats = 300 },

                // Black Panther showtimes
                new ShowTime { Id = 6, MovieId = 3, TheaterId = 3, StartTime = today.AddDays(1).AddHours(17), Price = 14.00m, AvailableSeats = 300 },
                new ShowTime { Id = 7, MovieId = 3, TheaterId = 1, StartTime = today.AddDays(1).AddHours(20), Price = 17.00m, AvailableSeats = 200 }
            );
        }
    }
}