using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MovieTicketBooking.Data;
using MovieTicketBooking.Models;

namespace MovieTicketBooking.Controllers
{
    public class BookingController : Controller
    {
        private readonly ApplicationDbContext _context;

        public BookingController(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Create(int showTimeId)
        {
            var showTime = await _context.ShowTimes
                .Include(s => s.Movie)
                .Include(s => s.Theater)
                .FirstOrDefaultAsync(s => s.Id == showTimeId);

            if (showTime == null || showTime.StartTime <= DateTime.Now)
                return NotFound();

            ViewBag.ShowTime = showTime;
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(int showTimeId, string customerName, string customerEmail,
            string customerPhone, int numberOfSeats)
        {
            var showTime = await _context.ShowTimes
                .Include(s => s.Movie)
                .Include(s => s.Theater)
                .FirstOrDefaultAsync(s => s.Id == showTimeId);

            if (showTime == null || showTime.StartTime <= DateTime.Now)
                return NotFound();

            if (showTime.AvailableSeats < numberOfSeats)
            {
                TempData["Error"] = "Not enough seats available!";
                ViewBag.ShowTime = showTime;
                return View();
            }

            var booking = new Booking
            {
                ShowTimeId = showTimeId,
                CustomerName = customerName,
                CustomerEmail = customerEmail,
                CustomerPhone = customerPhone,
                NumberOfSeats = numberOfSeats,
                TotalAmount = showTime.Price * numberOfSeats,
                BookingReference = GenerateBookingReference()
            };

            _context.Bookings.Add(booking);

            // Update available seats
            showTime.AvailableSeats -= numberOfSeats;

            await _context.SaveChangesAsync();

            TempData["Success"] = "Booking confirmed successfully!";
            return RedirectToAction("Confirmation", new { id = booking.Id });
        }

        public async Task<IActionResult> Confirmation(int id)
        {
            var booking = await _context.Bookings
                .Include(b => b.ShowTime)
                .ThenInclude(s => s.Movie)
                .Include(b => b.ShowTime)
                .ThenInclude(s => s.Theater)
                .FirstOrDefaultAsync(b => b.Id == id);

            if (booking == null)
                return NotFound();

            return View(booking);
        }

        private string GenerateBookingReference()
        {
            return "BK" + DateTime.Now.ToString("yyyyMMddHHmmss") + new Random().Next(1000, 9999);
        }
    }
}