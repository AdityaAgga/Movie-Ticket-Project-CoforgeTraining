using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MovieTicketBooking.Data;
using MovieTicketBooking.Models;

namespace MovieTicketBooking.Controllers
{
    public class MoviesController : Controller
    {
        private readonly ApplicationDbContext _context;

        public MoviesController(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Index()
        {
            var movies = await _context.Movies
                .Where(m => m.IsActive)
                .OrderBy(m => m.Title)
                .ToListAsync();
            return View(movies);
        }

        public async Task<IActionResult> Details(int id)
        {
            var movie = await _context.Movies
                .Include(m => m.ShowTimes)
                .ThenInclude(s => s.Theater)
                .FirstOrDefaultAsync(m => m.Id == id && m.IsActive);

            if (movie == null)
                return NotFound();

            // Filter showtimes for upcoming shows
            movie.ShowTimes = movie.ShowTimes
                .Where(s => s.StartTime > DateTime.Now && s.IsActive)
                .OrderBy(s => s.StartTime)
                .ToList();

            return View(movie);
        }
    }
}